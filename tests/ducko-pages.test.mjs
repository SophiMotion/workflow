import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import vm from 'node:vm';
const root = fileURLToPath(new URL('../', import.meta.url));
const ducko = resolve(root, 'ducko');

test('Ducko ships the pinned upstream runtime, audio and both complete model shard sets', async () => {
  const manifest = JSON.parse(await readFile(resolve(ducko, 'deployment-manifest.json'), 'utf8'));
  assert.equal(manifest.sourceRepository, 'https://github.com/fablab-UNNC/ducko-voice-demo');
  assert.equal(manifest.sourceCommit, '792764e99ddfa9a453b86daafe452c9ad48d2f0c');
  for (const [path, hash] of Object.entries(manifest.sourceFiles)) {
    let bytes = await readFile(resolve(ducko, path));
    if (path === 'index.html') bytes = Buffer.from(bytes.toString().replace(/\n<script data-sophistudio-https>[\s\S]*?<\/script>/, ''));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash, path);
  }
  const models = JSON.parse(await readFile(resolve(ducko, 'models-browser/manifest.json'), 'utf8'));
  assert.deepEqual(models.map(model => model.language).sort(), ['en', 'zh']);
  for (const model of models) {
    const chunks = [];
    for (const part of model.parts) {
      const bytes = await readFile(resolve(ducko, 'models-browser', part.file));
      assert.equal(bytes.length, part.bytes);
      assert.equal(createHash('sha256').update(bytes).digest('hex'), part.sha256);
      chunks.push(bytes);
    }
    const archive = Buffer.concat(chunks);
    assert.equal(archive.length, model.bytes);
    assert.equal(createHash('sha256').update(archive).digest('hex'), model.sha256);
  }
});

test('Ducko page and all answer audio resolve inside the deployed subdirectory', async () => {
  const html = await readFile(resolve(ducko, 'index.html'), 'utf8');
  const sources = [...html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').matchAll(/\b(?:src|href)="([^"]+)"/g)].map(match => match[1]);
  sources.push(...[...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(match => match[1]));
  const context = { window: {} };
  for (const file of ['samples.js', 'dialogue-data.js']) vm.runInNewContext(await readFile(resolve(ducko, file), 'utf8'), context);
  const collect = object => {
    for (const value of Object.values(object)) {
      if (value && typeof value === 'object') collect(value);
      else if (typeof value === 'string' && value.startsWith('audio/')) sources.push(value);
    }
  };
  collect(context.window);
  sources.push('audio/check/question.wav', 'audio/check/followup.wav', 'vendor/vosk-browser/dist/vosk.js');
  for (const source of sources) {
    if (/^(?:https?:|data:|#)/.test(source)) continue;
    for (const base of ['https://sophistudio.com/ducko/', 'https://example.com/workflow/ducko/']) {
      const url = new URL(source, base);
      assert.ok(url.href.startsWith(base), source);
      await access(resolve(ducko, decodeURIComponent(url.pathname.slice(new URL(base).pathname.length))));
    }
  }
});

test('Ducko preserves upstream dialogue and contextual follow-up routing', () => {
  assert.match(execFileSync(process.execPath, ['test_dialogue.cjs'], { cwd: ducko, encoding: 'utf8' }), /34 dialogue routing checks passed/);
});

test('Ducko homepage card preserves its version and creative category across hosting paths', async () => {
  for (const base of ['https://sophistudio.com/', 'https://sophimotion.github.io/workflow/', 'http://127.0.0.1:4187/']) {
    const context = { window: {}, URL, document: { currentScript: { src: `${base}unit/js/config.js` }, body: { dataset: { workflowScope: 'engineering' } } } };
    vm.runInNewContext(await readFile(resolve(root, 'unit/js/config.js'), 'utf8'), context);
    vm.runInNewContext(await readFile(resolve(root, 'unit/js/views.js'), 'utf8'), context);
    const card = context.window.PFXViews.renderWorkflow().match(/data-module="ducko" data-category="creative"[^>]+href="([^"]+)"/);
    assert.ok(card);
    assert.equal(context.window.PFX_PATHS.resolve(card[1]), `${base}ducko/?v=20261102-3`);
  }
});


test('Ducko upgrades only its public HTTP entry and preserves path, query and fragment', async () => {
  const html = await readFile(resolve(ducko, 'index.html'), 'utf8');
  const source = html.match(/<script data-sophistudio-https>([\s\S]*?)<\/script>/)[1];
  for (const href of ['http://sophistudio.com/ducko/?v=20261102-3#chat', 'http://www.sophistudio.com/ducko/']) {
    let destination;
    const url = new URL(href);
    vm.runInNewContext(source, { URL, location: { href, protocol: url.protocol, hostname: url.hostname, replace: value => { destination = value; } } });
    assert.equal(destination, href.replace('http:', 'https:'));
  }
  for (const href of ['http://127.0.0.1:4187/ducko/', 'http://localhost:4187/ducko/', 'file:///example/ducko/index.html', 'https://sophistudio.com/ducko/', 'http://example.com/ducko/']) {
    const url = new URL(href);
    vm.runInNewContext(source, { URL, location: { href, protocol: url.protocol, hostname: url.hostname, replace: () => assert.fail('Unexpected redirect: ' + href) } });
  }
});
