/*
 * Copyright 2025 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */

/* eslint-env mocha */

import assert from 'assert';
import http from 'http';
import path from 'path';
import fse from 'fs-extra';
import EdgeESBuildBundler from '../src/EdgeESBuildBundler.js';
import { createTestRoot } from './utils.js';

async function withServer(handler, fn) {
  const server = http.createServer(handler);
  await new Promise((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });
  try {
    const { port } = server.address();
    return await fn(`http://127.0.0.1:${port}/`);
  } finally {
    server.close();
  }
}

describe('EdgeESBuildBundler Tests', () => {
  it('detects available commands', () => {
    const bundler = new EdgeESBuildBundler({});
    assert.strictEqual(bundler.isCommandAvailable('node'), true);
    assert.strictEqual(bundler.isCommandAvailable('no-such-command-xyz'), false);
  });

  it('waits for a server to become ready', async () => {
    const server = http.createServer((req, res) => res.end('ok'));
    await new Promise((resolve) => {
      server.listen(0, '127.0.0.1', resolve);
    });
    try {
      const bundler = new EdgeESBuildBundler({});
      const { port } = server.address();
      assert.strictEqual(await bundler.waitForServer(`http://127.0.0.1:${port}/`, 2000, 50), true);
    } finally {
      server.close();
    }
  });

  it('treats client errors as a ready server', async () => {
    const bundler = new EdgeESBuildBundler({});
    const ready = await withServer((req, res) => {
      res.statusCode = 404;
      res.end();
    }, (url) => bundler.waitForServer(url, 2000, 50));
    assert.strictEqual(ready, true);
  });

  it('keeps waiting while the server returns server errors', async () => {
    const bundler = new EdgeESBuildBundler({});
    const ready = await withServer((req, res) => {
      res.statusCode = 503;
      res.end();
    }, (url) => bundler.waitForServer(url, 200, 50));
    assert.strictEqual(ready, false);
  });

  it('rejects a config without bundle or dependency paths', async () => {
    await assert.rejects(
      new EdgeESBuildBundler({}).createBundle(),
      /edge bundle path is undefined/,
    );
    await assert.rejects(
      new EdgeESBuildBundler({ edgeBundle: 'dist/bundle.js' }).createBundle(),
      /dependencies info path is undefined/,
    );
  });

  describe('createBundle', () => {
    let testRoot;

    beforeEach(async () => {
      testRoot = await createTestRoot();
      await fse.outputFile(path.resolve(testRoot, 'src', 'index.js'), [
        "import { fetch } from '@adobe/fetch';",
        "import ext from 'my-external';",
        'export const main = () => fetch(ext);',
      ].join('\n'));
      await fse.outputFile(path.resolve(testRoot, 'entry.js'), [
        "import { main } from './main.js';",
        "import { env } from 'fastly:env';",
        'export default { fetch: (req) => main(req, env) };',
      ].join('\n'));
    });

    afterEach(async () => {
      await fse.remove(testRoot);
    });

    function createBundler(cfg) {
      return new EdgeESBuildBundler({
        cwd: testRoot,
        file: path.resolve(testRoot, 'src', 'index.js'),
        adapterFile: path.resolve(testRoot, 'entry.js'),
        edgeBundle: path.resolve(testRoot, 'dist', 'bundle.js'),
        depFile: path.resolve(testRoot, 'dist', 'deps.json'),
        dependencies: {},
        log: { info: () => {}, warn: () => {} },
        ...cfg,
      });
    }

    it('bundles with aliases and externals', async () => {
      const bundler = createBundler({ externals: ['my-external', /ignored-regexp/] });
      await bundler.createBundle();
      const bundle = await fse.readFile(path.resolve(testRoot, 'dist', 'bundle.js'), 'utf-8');
      assert.match(bundle, /from "my-external"/);
      assert.match(bundle, /from "fastly:env"/);
      assert.doesNotMatch(bundle, /@adobe\/fetch/);
      assert.ok(await fse.pathExists(path.resolve(testRoot, 'dist', 'deps.json')));
    });

    it('minifies and reports progress', async () => {
      const progress = [];
      const bundler = createBundler({
        edgeExternals: ['my-external'],
        minify: true,
        progressHandler: (pct, msg) => progress.push(msg),
      });
      const config = await bundler.getESBuildConfig();
      assert.strictEqual(config.minify, true);
      await bundler.createBundle();
      assert.ok(progress.length > 0);
    });
  });

  it('gives up waiting for a server that never starts', async () => {
    const bundler = new EdgeESBuildBundler({});
    assert.strictEqual(await bundler.waitForServer('http://127.0.0.1:1/', 200, 50), false);
  });

  it('skips validation without local runtimes', async () => {
    const messages = [];
    const bundler = new EdgeESBuildBundler({
      cwd: process.cwd(),
      edgeBundle: 'dist/bundle.js',
      log: { info: (m) => messages.push(m), warn: (m) => messages.push(m) },
    });
    bundler.isCommandAvailable = () => false;
    assert.deepStrictEqual(await bundler.validateBundle(), {});
    assert.ok(messages.some((m) => m.includes('skipping bundle validation')));
  });

  it('resolves dependency infos from the metafile', async () => {
    const bundler = new EdgeESBuildBundler({ cwd: process.cwd(), dependencies: {} });
    await bundler.resolveDependencyInfos({
      inputs: {
        'src/index.js': {},
        'node_modules/chalk-template/index.js': {},
        'node_modules/@adobe/fetch/src/index.js': {},
        'node_modules/no-such-package-xyz/index.js': {},
      },
    });
    assert.deepStrictEqual(bundler.cfg.dependencies.main.map((d) => d.name), ['@adobe/fetch', 'chalk-template']);
  });
});
