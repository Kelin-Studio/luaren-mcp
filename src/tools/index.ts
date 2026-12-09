import { products, productUrl, shades, shop, shopFaqs, AS_OF, SITE } from '../data/catalogue.js';
import { ToolError, num, str } from '../lib/args.js';
import { fullView, needProduct, priceOf, searchProducts, sgd, summaryView, variantView } from '../lib/catalogue.js';
import { COLOURS, PLACES, STRENGTHS, shadeFor, type Colour, type Place, type Strength } from '../lib/shade-finder.js';
import { READ, pick } from './helpers.js';
import type { Tool } from './types.js';

const CATEGORIES = ['sunscreen', 'lip-tint', 'cleanser', 'essence'] as const;

const searchProductsTool: Tool = {
  name: 'search_products',
  title: 'Search LuaRén products',
  description:
    'Search the four LuaRén products sold in Singapore (Lip & Cheek tint, Cica Sunscreen SPF50+, sachet cleanser, Pure Essence) by a few words, a category or a maximum price in SGD. Leave everything empty to list all four. Prices are shown only when confirmed by the shop.',
  inputSchema: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'Words such as "sunscreen", "lip tint", "face wash for travel".' },
      category: { type: 'string', enum: [...CATEGORIES], description: 'Limit to one category.' },
      max_price_sgd: { type: 'number', description: 'Only products with an option at or under this price.' },
    },
  },
  annotations: { title: 'Search LuaRén products', ...READ },
  run(args) {
    const query = str(args, 'query', { max: 200 }) ?? '';
    const category = pick(args, 'category', CATEGORIES.map((c) => c.replace('-', '_')) as readonly string[]);
    const max = num(args, 'max_price_sgd', { min: 0, max: 10000 });
    let hits = searchProducts(query).map((h) => h.product);
    if (category) hits = hits.filter((p) => p.category.replace('-', '_') === category);
    if (max !== undefined) hits = hits.filter((p) => p.priceConfirmed && p.variants.some((v) => v.priceCents / 100 <= max));
    return { count: hits.length, products: hits.map(summaryView), as_of: AS_OF, shop: SITE };
  },
};

const getProductTool: Tool = {
  name: 'get_product',
  title: 'Get a LuaRén product',
  description:
    'Full details of one LuaRén product: shades or pack sizes with prices in SGD, ingredients as listed on the pack, how to use it, answers to common questions and a link to its page. Pass the slug or the name. Where the price is not confirmed it says "price to be confirmed".',
  inputSchema: {
    type: 'object',
    properties: { product: { type: 'string', description: 'Slug or name, for example "cica-sunscreen-spf50" or "Pure Essence".' } },
    required: ['product'],
  },
  annotations: { title: 'Get a LuaRén product', ...READ },
  run(args) {
    const input = str(args, 'product', { max: 200 });
    if (!input) throw new ToolError('product is required. Call search_products to see the four products.');
    return fullView(needProduct(input));
  },
};

const findShadeTool: Tool = {
  name: 'find_shade',
  title: 'Find a Lip & Cheek shade',
  description:
    'Pick one of the eight Tinting Ombre Glow Lip & Cheek shades from three questions: which colour the person reaches for most (colour), how much colour they like (strength: hint, some_shine or full) and where they will wear it (where: lips, cheeks or both). Ask the person, then call this. Call with no arguments to list all eight shades.',
  inputSchema: {
    type: 'object',
    properties: {
      colour: { type: 'string', enum: Object.keys(COLOURS), description: `Colour they reach for most: ${Object.entries(COLOURS).map(([k, v]) => `${k} (${v.label})`).join(', ')}.` },
      strength: { type: 'string', enum: Object.keys(STRENGTHS), description: 'How much colour: hint, some_shine or full.' },
      where: { type: 'string', enum: Object.keys(PLACES), description: 'Where they will wear it: lips, cheeks or both.' },
    },
  },
  annotations: { title: 'Find a Lip & Cheek shade', ...READ },
  run(args) {
    const colour = pick(args, 'colour', Object.keys(COLOURS) as Colour[]);
    const strength = pick(args, 'strength', Object.keys(STRENGTHS) as Strength[]);
    const where = pick(args, 'where', Object.keys(PLACES) as Place[]);
    const lipCheek = products.find((p) => p.category === 'lip-tint');
    if (!lipCheek) throw new ToolError('Lip & Cheek is not in the catalogue.');
    if (!colour) {
      return {
        questions: [
          { key: 'colour', ask: 'Which colours do you reach for most?', options: Object.entries(COLOURS).map(([k, v]) => ({ value: k, label: v.label })) },
          { key: 'strength', ask: 'How much colour do you like?', options: Object.entries(STRENGTHS).map(([k, v]) => ({ value: k, label: v.label })) },
          { key: 'where', ask: 'Where will you wear it most?', options: Object.entries(PLACES).map(([k, v]) => ({ value: k, label: v.label })) },
        ],
        shades: shades.map(({ code, name, look, note }) => ({ code, name, look, note })),
        price_per_shade: priceOf(lipCheek, lipCheek.variants[0]!).price,
        as_of: AS_OF,
      };
    }
    const shade = shadeFor(colour);
    const variant = lipCheek.variants.find((v) => v.sku === `LC-${shade.code}`)!;
    return {
      shade: { code: shade.code, name: shade.name, look: shade.look, note: shade.note },
      tips: [strength ? STRENGTHS[strength].tip : undefined, where ? PLACES[where].tip : undefined].filter(Boolean),
      missing_answers: [strength ? undefined : 'strength', where ? undefined : 'where'].filter(Boolean),
      ...priceOf(lipCheek, variant),
      url: productUrl(lipCheek.slug, variant.sku),
      note: 'The shade comes from the colour the person likes. Swatches on screen are a guide, not a lab value.',
      as_of: AS_OF,
    };
  },
};

const deliveryTool: Tool = {
  name: 'get_delivery_and_returns',
  title: 'Delivery and returns',
  description: 'How LuaRén Singapore delivers and takes returns: where it ships, the fee, the free delivery threshold, how long it takes, payment methods, returns and what to do if something arrives damaged.',
  inputSchema: { type: 'object', properties: {} },
  annotations: { title: 'Delivery and returns', ...READ },
  run() {
    const [h0, h1] = shop.handlingDays;
    const [t0, t1] = shop.transitDays;
    return {
      delivery: {
        where: 'Singapore addresses only',
        fee: sgd(shop.deliveryFeeCents),
        free_from: sgd(shop.freeDeliveryFromCents),
        packed: `Within ${h0 === 0 ? '' : `${h0} to `}${h1} working days, from stock held in Singapore`,
        arrives: `Usually ${t0} to ${t1} working days after it is packed`,
        email: 'A receipt by email when you pay, and another email when the order is on its way.',
      },
      payment: { methods: shop.paymentMethods, handled_by: 'Stripe. The shop never sees card details.', sold_by: shop.seller },
      returns: {
        window: `${shop.returnDays} days from delivery`,
        condition: `Items must be ${shop.returnCondition}. Opened skincare and colour cannot be taken back, for hygiene reasons.`,
        how: 'Contact the shop first with the order number. Return postage is paid by the customer. The item price is refunded to the original payment method within five working days of receipt.',
      },
      damaged_or_wrong: 'Contact the shop within seven days with a photo. They send a replacement at no cost, or refund in full.',
      page: `${SITE}/delivery-returns`,
      contact: `${SITE}/contact`,
      as_of: AS_OF,
    };
  },
};

const faqTool: Tool = {
  name: 'get_faq',
  title: 'LuaRén FAQ',
  description: 'Answers to common questions about LuaRén Singapore: ordering, payment, delivery, authenticity, and each product. Pass a few words to filter, or leave empty for the shop-wide questions.',
  inputSchema: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'Words to match in the question or answer, for example "white cast" or "return".' },
      product: { type: 'string', description: 'Also include the questions for one product (slug or name).' },
    },
  },
  annotations: { title: 'LuaRén FAQ', ...READ },
  run(args) {
    const query = (str(args, 'query', { max: 200 }) ?? '').toLowerCase();
    const productInput = str(args, 'product', { max: 200 });
    const rows: { scope: string; q: string; a: string }[] = shopFaqs.map((f) => ({ scope: f.group, q: f.q, a: f.a }));
    const list = productInput ? [needProduct(productInput)] : query ? products : [];
    for (const p of list) for (const f of p.faqs) rows.push({ scope: p.name, q: f.q, a: f.a });
    const terms = query.split(/\s+/).filter(Boolean);
    const out = terms.length ? rows.filter((r) => terms.some((t) => `${r.q} ${r.a}`.toLowerCase().includes(t))) : rows;
    return { count: out.length, faqs: out, page: `${SITE}/faq`, as_of: AS_OF };
  },
};

const buyLinkTool: Tool = {
  name: 'get_buy_link',
  title: 'Link to buy',
  description:
    'A link to buy a LuaRén product on the shop website, with the shade or pack size preselected when you give one. This only returns a link and a price. It does not add to a bag, order or take payment: the person checks out on the website.',
  inputSchema: {
    type: 'object',
    properties: {
      product: { type: 'string', description: 'Slug or name.' },
      option: { type: 'string', description: 'Shade code or name ("03", "Peach Core") for Lip & Cheek, or pack size ("7", "30") for the cleanser.' },
    },
    required: ['product'],
  },
  annotations: { title: 'Link to buy', ...READ },
  run(args) {
    const input = str(args, 'product', { max: 200 });
    if (!input) throw new ToolError('product is required.');
    const p = needProduct(input);
    const opt = str(args, 'option', { max: 100 })?.toLowerCase();
    let chosen = p.variants.length === 1 ? p.variants[0] : undefined;
    if (opt) {
      const digits = opt.replace(/\D+/g, '');
      chosen = p.variants.find((v) => v.sku.toLowerCase() === opt || v.label.toLowerCase().includes(opt) || (digits && (v.sku.endsWith(`-${digits.padStart(2, '0')}`) || v.sku === `QF-${digits}`)));
      if (!chosen) throw new ToolError(`Unknown option "${opt}". Options: ${p.variants.map((v) => v.label || v.sku).join(', ')}.`);
    }
    return {
      product: p.name,
      option: chosen?.label || null,
      ...(chosen ? priceOf(p, chosen) : { price: 'choose an option first', price_sgd: null }),
      options: chosen ? undefined : p.variants.map((v) => variantView(p, v)),
      buy_url: productUrl(p.slug, chosen?.sku),
      in_stock_in_singapore: p.available,
      note: `Checkout is on the website (${shop.paymentMethods.join(', ')}). Delivery is ${sgd(shop.deliveryFeeCents)}, free from ${sgd(shop.freeDeliveryFromCents)}. This tool does not place an order.`,
      as_of: AS_OF,
    };
  },
};

/** Every tool, hosted and local. One definition each; add a tool by adding it here. */
export const TOOLS: Tool[] = [searchProductsTool, getProductTool, findShadeTool, deliveryTool, faqTool, buyLinkTool];

export type { Tool } from './types.js';
