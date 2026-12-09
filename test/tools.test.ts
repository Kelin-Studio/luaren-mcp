import assert from 'node:assert/strict';
import { test } from 'node:test';
import { products } from '../src/data/catalogue.js';
import { INFO } from '../src/info.js';
import { handleMessage } from '../src/server.js';
import { TOOLS } from '../src/tools/index.js';

const run = (name: string, args: Record<string, unknown> = {}) => {
  const tool = TOOLS.find((t) => t.name === name);
  assert.ok(tool, `tool ${name} exists`);
  return tool.run(args) as Promise<Record<string, any>> | Record<string, any>;
};

test('six tools, all read only', () => {
  assert.deepEqual(TOOLS.map((t) => t.name), ['search_products', 'get_product', 'find_shade', 'get_delivery_and_returns', 'get_faq', 'get_buy_link']);
  for (const t of TOOLS) assert.equal(t.annotations.readOnlyHint, true);
});

test('search_products lists all four, finds sunscreen, filters by price', async () => {
  assert.equal((await run('search_products')).count, 4);
  const sun = await run('search_products', { query: 'sunscreen' });
  assert.equal(sun.products[0].slug, 'cica-sunscreen-spf50');
  assert.equal(sun.products[0].price, 'S$24.90');
  const cheap = await run('search_products', { max_price_sgd: 9 });
  assert.deepEqual(cheap.products.map((p: any) => p.slug), ['quick-foaming-skin-pack-cleanser-moist']);
  const tint = await run('search_products', { query: 'blush for cheeks' });
  assert.equal(tint.products[0].slug, 'tinting-ombre-glow-lip-cheek');
});

test('get_product returns options with prices, ingredients and how to use', async () => {
  const c = await run('get_product', { product: 'Sachet Cleanser' });
  assert.equal(c.options.length, 2);
  assert.equal(c.options[1].price, 'S$39.90');
  assert.match(c.how_to_use, /30 seconds/);
  const s = await run('get_product', { product: 'cica-sunscreen-spf50' });
  assert.match(s.ingredients, /niacinamide/);
  const e = await run('get_product', { product: 'pure essence' });
  assert.match(e.ingredients, /not published/);
  const t = await run('get_product', { product: 'lip tint' });
  assert.equal(t.shades.length, 8);
  assert.equal(t.options[0].price, 'S$14.90');
  await assert.rejects(async () => run('get_product', { product: 'perfume' }), /No LuaRén product/);
});

test('an unconfirmed price is never shown as a price', async () => {
  const p = products[3]!;
  p.priceConfirmed = false;
  try {
    const out = await run('get_product', { product: p.slug });
    assert.equal(out.price, 'price to be confirmed');
    assert.equal(out.options[0].price_sgd, null);
    assert.equal((await run('search_products', { max_price_sgd: 100 })).count, 3);
  } finally {
    p.priceConfirmed = true;
  }
});

test('find_shade maps the colour answer to a shade and adds tips', async () => {
  const a = await run('find_shade', { colour: 'nude', strength: 'hint', where: 'both' });
  assert.equal(a.shade.code, '04');
  assert.equal(a.tips.length, 2);
  assert.match(a.url, /sku=LC-04$/);
  assert.equal(a.price, 'S$14.90');
  const b = await run('find_shade', { colour: 'plum' });
  assert.equal(b.shade.name, 'Curtain Call');
  assert.deepEqual(b.missing_answers, ['strength', 'where']);
  const all = await run('find_shade');
  assert.equal(all.shades.length, 8);
  assert.equal(all.questions.length, 3);
  await assert.rejects(async () => run('find_shade', { colour: 'green' }), /colour must be one of/);
});

test('delivery and returns match the shop rules', async () => {
  const d = await run('get_delivery_and_returns');
  assert.equal(d.delivery.fee, 'S$3.50');
  assert.equal(d.delivery.free_from, 'S$40.00');
  assert.match(d.returns.window, /14 days/);
  assert.deepEqual(d.payment.methods, ['Card', 'PayNow', 'GrabPay']);
});

test('get_faq filters by words', async () => {
  const all = await run('get_faq');
  assert.equal(all.count, 9);
  const cast = await run('get_faq', { query: 'white cast' });
  assert.ok(cast.faqs.some((f: any) => /white cast/i.test(f.q)));
});

test('get_buy_link builds a site link and never orders', async () => {
  const l = await run('get_buy_link', { product: 'lip and cheek', option: '03' });
  assert.equal(l.buy_url, 'https://luaren.club/products/tinting-ombre-glow-lip-cheek?sku=LC-03');
  assert.equal(l.option, '03 Peach Core');
  const q = await run('get_buy_link', { product: 'cleanser', option: '30' });
  assert.match(q.buy_url, /sku=QF-30$/);
  const one = await run('get_buy_link', { product: 'pure essence' });
  assert.equal(one.price, 'S$34.90');
  await assert.rejects(async () => run('get_buy_link', { product: 'cleanser', option: '12' }), /Unknown option/);
});

test('no tool output has a Shopee link or a long dash', async () => {
  const outs = await Promise.all(TOOLS.map((t) => run(t.name, t.name === 'get_product' || t.name === 'get_buy_link' ? { product: 'pure essence' } : {})));
  const blob = JSON.stringify(outs) + JSON.stringify(INFO);
  assert.doesNotMatch(blob, /shopee/i);
  assert.ok(!blob.includes(String.fromCharCode(0x2013)) && !blob.includes(String.fromCharCode(0x2014)));
});

test('JSON-RPC: initialize, tools/list and tools/call', async () => {
  const init: any = await handleMessage({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18' } }, TOOLS, INFO);
  assert.equal(init.result.protocolVersion, '2025-06-18');
  assert.equal(init.result.serverInfo.name, 'studio.kelin/luaren');
  const list: any = await handleMessage({ jsonrpc: '2.0', id: 2, method: 'tools/list' }, TOOLS, INFO);
  assert.equal(list.result.tools.length, 6);
  const call: any = await handleMessage({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'get_faq', arguments: { query: 'pay' } } }, TOOLS, INFO);
  assert.equal(call.result.isError, false);
  const bad: any = await handleMessage({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'get_product', arguments: {} } }, TOOLS, INFO);
  assert.equal(bad.result.isError, true);
  assert.equal(await handleMessage({ jsonrpc: '2.0', method: 'notifications/initialized' }, TOOLS, INFO), null);
});
