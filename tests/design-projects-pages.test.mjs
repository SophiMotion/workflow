import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const root = new URL('../', import.meta.url);

for (const route of ['pcb', 'sophikart', 'airless-tire']) {
  test(`${route} ships the complete, unchanged upstream static artifact`, async () => {
    const manifest = JSON.parse(await readFile(new URL(`${route}/deployment-manifest.json`, root), 'utf8'));
    assert.match(manifest.sourceCommit, /^[0-9a-f]{40}$/);
    for (const [name, expected] of Object.entries(manifest.files)) {
      const bytes = await readFile(new URL(`${route}/${name}`, root));
      assert.equal(bytes.length, expected.bytes, `${route}/${name} size`);
      assert.equal(createHash('sha256').update(bytes).digest('hex'), expected.sha256, `${route}/${name} hash`);
      if (!name.endsWith('.html')) continue;
      const html = bytes.toString();
      const markup = html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, '$1</script>');
      for (const [, path] of markup.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)) {
        if (/^(?:#|https?:|data:|mailto:)/.test(path)) continue;
        const url = new URL(path, `https://example.com/nested/workflow/${route}/${name}`);
        assert.ok(url.pathname.startsWith(`/nested/workflow/${route}/`), `${route}/${name}: ${path} escapes its subpath`);
        await access(new URL(url.pathname.slice('/nested/workflow/'.length), root));
      }
    }
    await access(new URL(`assets/workflow-previews/${route}.jpg`, root));
  });
}

test('PCB retains its embedded STEP parser, valid WebAssembly and third-party notices', async () => {
  const html = await readFile(new URL('pcb/index.html', root), 'utf8');
  const wasm = html.match(/<script id="occtWasm"[^>]*>([\s\S]*?)<\/script>/)[1].trim();
  assert.equal(WebAssembly.validate(Buffer.from(wasm, 'base64')), true);
  assert.match(html, /id="occtSource"/);
  assert.match(html, /id="thirdPartyLicenses"/);
});

test('Airless static quotation preserves validation and calculated totals without a server', () => {
  const { validateQuote, calculateQuote, buildQuoteRecord } = require('../airless-tire/quotation.js');
  const input = {clientName:'Demo', email:'demo@example.com', phone:'00000000000', material:'TPU 90', partWeightG:120, pricePerGram:.35, quantity:10, setupCost:50, additionalCost:20, taxRate:.15};
  assert.equal(validateQuote({...input, email:''}).valid, false);
  assert.equal(validateQuote({...input, partWeightG:0}).valid, false);
  const quote = calculateQuote(input);
  assert.equal(quote.materialCost, 420);
  assert.equal(quote.total, 563.5);
  assert.equal(buildQuoteRecord(input, quote)['Total quotation'], '¥563.50');
});
