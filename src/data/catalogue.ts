/**
 * LuaRén Singapore catalogue, copied from the shop's own source on 9 Dec 2026
 * (luaren-sg: src/lib/products.ts, faq.ts, shop.ts). Wording is the shop's wording.
 *
 * A price counts only when `priceConfirmed` is true. Anything else is reported as "price to be confirmed".
 * Change a price here only after it has changed on the website.
 */

export const SITE = 'https://luaren.club';
export const AS_OF = '2026-12-09';

export type CategorySlug = 'sunscreen' | 'lip-tint' | 'cleanser' | 'essence';

export interface Variant {
  sku: string;
  /** Shade or pack size, empty when the product has one variant. */
  label: string;
  priceCents: number;
}

export interface Product {
  slug: string;
  name: string;
  short: string;
  line: 'Lua' | 'Rén';
  category: CategorySlug;
  /** What a shopper might call it, used only for search. */
  aliases: string[];
  benefit: string;
  summary: string;
  body: string[];
  size: string;
  /** Key ingredients as written on the pack. Absent until LuaRén publishes a list for this product. */
  ingredients?: string;
  howTo: string;
  details: { label: string; value: string }[];
  tags: string[];
  faqs: { q: string; a: string }[];
  pairsWith: string[];
  /** True when the shop holds stock in Singapore. */
  available: boolean;
  /** False while the price is a placeholder. */
  priceConfirmed: boolean;
  variantLabel?: 'Shade' | 'Pack size';
  variants: Variant[];
}

export interface Shade {
  code: string;
  name: string;
  /** A screen guide to the colour on skin, not a lab value. */
  swatch: string;
  look: string;
  note: string;
}

export const shades: Shade[] = [
  { code: '00', name: 'Diffusion', swatch: '#a2c5de', look: 'Clear blue glow', note: 'Turns clear on the lips for a cool, glassy shine. Wear it alone or over another shade to change its tone.' },
  { code: '01', name: 'Fleeting Tutu', swatch: '#b02a49', look: 'Juicy berry pink', note: 'A bright pink with a little berry in it. Sheer and fresh with one layer, bold with three.' },
  { code: '02', name: 'Stay Over', swatch: '#7a282d', look: 'Deep rose red', note: 'A rich red with a brown note. The shade for evenings, or a deep flush on the cheeks.' },
  { code: '03', name: 'Peach Core', swatch: '#d86470', look: 'Coral pink', note: 'A warm coral pink that brightens the face. Easy on lips and cheeks at once.' },
  { code: '04', name: 'Quad Shot', swatch: '#b98f95', look: 'Rosy brown', note: 'A soft rosy brown, close to your own lip colour. The everyday shade.' },
  { code: '05', name: 'Curtain Call', swatch: '#6f4253', look: 'Plum berry', note: 'A deep plum. Glossy and dark at the centre, softer towards the edges.' },
  { code: '06', name: 'Fig Ombre', swatch: '#a87c88', look: 'Dusty mauve', note: 'A muted mauve pink, soft and a little cool. Made for the ombre look.' },
  { code: '07', name: 'Tangerine', swatch: '#cc6250', look: 'Peachy orange', note: 'A warm peach with orange in it. Glowy and fresh on warmer skin tones.' },
];

export const products: Product[] = [
  {
    slug: 'tinting-ombre-glow-lip-cheek',
    name: 'Tinting Ombre Glow Lip & Cheek',
    short: 'Lip & Cheek',
    line: 'Lua',
    category: 'lip-tint',
    aliases: ['lip tint', 'cheek tint', 'lip and cheek', 'blush', 'lip stain', 'lip gloss', 'ombre lips', 'tint'],
    benefit: 'Sheer, glossy or vivid: one Korean tint for lips and cheeks.',
    summary: 'One tint, three moods. Sheer with one layer, glossy with two, vivid with three.',
    body: [
      'The tint LuaRén is known for in Korea. Three bands of colour sit inside a clear bottle, so you can see the shade before you open it.',
      'Use it on lips and on cheeks. One layer gives a sheer wash, a second adds gloss, a third builds full colour. Sheer at 9am, glossy at lunch, vivid by dinner.',
    ],
    size: '4.3 g, eight shades',
    howTo: 'Tap onto lips or cheeks. Let it set, then add a layer for more colour.',
    details: [
      { label: 'Size', value: '4.3 g' },
      { label: 'Shades', value: 'Eight, from 00 Diffusion to 07 Tangerine' },
      { label: 'Use on', value: 'Lips and cheeks' },
      { label: 'Made in', value: 'Korea' },
    ],
    tags: ['Lips', 'Cheeks', 'Buildable'],
    faqs: [
      { q: 'Can I use it on my cheeks as well as my lips?', a: 'Yes. It is made for both. Dot a little on the apples of the cheeks and blend upwards with a fingertip, then use the same shade on your lips for a matching flush.' },
      { q: 'What is the difference between a lip tint and a lip stain?', a: 'Both sink into the lips instead of sitting on top like a lipstick. A stain is usually matte and dries down. This tint stays glossy, and you control the colour by how many layers you apply.' },
      { q: 'How do I get the ombre look?', a: 'Apply one layer to the centre of the lips and blot outwards with a fingertip. Add a second layer at the centre only for a gradient that is deeper inside and softer at the edges.' },
      { q: 'Which shade should I start with?', a: 'Try the shade finder on the website: see all eight on real lips and on the face, or let it pick one for you. For an everyday shade, 04 Quad Shot is a rosy brown and 06 Fig Ombre a dusty mauve.' },
    ],
    pairsWith: ['cica-sunscreen-spf50', 'quick-foaming-skin-pack-cleanser-moist'],
    available: true,
    priceConfirmed: true,
    variantLabel: 'Shade',
    variants: shades.map((s) => ({ sku: `LC-${s.code}`, label: `${s.code} ${s.name}`, priceCents: 1490 })),
  },
  {
    slug: 'cica-sunscreen-spf50',
    name: 'Cica Sunscreen SPF50+ PA++++',
    short: 'Cica Sunscreen',
    line: 'Rén',
    category: 'sunscreen',
    aliases: ['sunscreen', 'sunblock', 'spf', 'spf50', 'sun cream', 'face sunscreen', 'makeup base', 'cica'],
    benefit: 'SPF50+ PA++++, no white cast, sits under makeup.',
    summary: 'Daily SPF50+ with cica, niacinamide and ginseng berry. No white cast, and it sits under makeup.',
    body: [
      'Sunscreen you forget you are wearing. A light cream with SPF50+ and PA++++ that leaves no white cast, made for days that start humid and stay that way.',
      'It doubles as a makeup base, so it can be the last step of your morning and the first step of your face.',
    ],
    size: '50 ml',
    ingredients: 'Cica (Centella asiatica), niacinamide, ginseng berry',
    howTo: 'Smooth over face and neck as the last step of your morning routine. Reapply through the day, and after sweating or swimming.',
    details: [
      { label: 'Size', value: '50 ml' },
      { label: 'Protection', value: 'SPF50+, PA++++' },
      { label: 'Key ingredients', value: 'Cica, niacinamide, ginseng berry' },
      { label: 'Made in', value: 'Korea' },
    ],
    tags: ['SPF50+', 'No white cast', 'Makeup base'],
    faqs: [
      { q: 'Does it leave a white cast?', a: 'No. It is a light cream that blends clear, so it can be worn on its own or under makeup.' },
      { q: 'Is it good for Singapore weather?', a: 'It was chosen for days that start humid and stay that way: a light texture that does not feel heavy, with high SPF50+ and PA++++ protection for daily outdoor time.' },
      { q: 'Can I wear it under makeup?', a: 'Yes. Apply it as the last step of your skincare, let it settle for a minute, then go on with foundation or tint. It doubles as a makeup base.' },
      { q: 'How often should I reapply?', a: 'Reapply every two to three hours when you are outdoors, and after sweating, swimming or towelling off.' },
      { q: 'What do SPF50+ and PA++++ mean?', a: 'SPF measures protection from UVB, the rays behind sunburn. PA is the Asian rating for UVA protection, and PA++++ is the highest grade.' },
    ],
    pairsWith: ['quick-foaming-skin-pack-cleanser-moist', 'tinting-ombre-glow-lip-cheek'],
    available: true,
    priceConfirmed: true,
    variants: [{ sku: 'CS-50', label: '', priceCents: 2490 }],
  },
  {
    slug: 'quick-foaming-skin-pack-cleanser-moist',
    name: 'Quick Foaming Skin Pack Cleanser Moist',
    short: 'Sachet Cleanser',
    line: 'Rén',
    category: 'cleanser',
    aliases: ['cleanser', 'face wash', 'facial wash', 'foaming cleanser', 'sachet', 'sachets', 'travel size', 'gym', 'skin pack'],
    benefit: 'A cream that foams up on its own. One sachet, one face.',
    summary: 'A cleanser that lives in your gym bag. One sachet, about a minute, done.',
    body: [
      'Single-use sachets of a foaming cleanser, sealed so nothing leaks into your bag. Tear one open after the gym, on a work trip or at the end of a long, sticky day.',
      'Smooth the cream over your face and it bubbles up into a fine foam by itself in about 30 seconds, no lathering needed. Rinse, and you are done. The pale blue pack is the one to look for.',
    ],
    size: 'Packs of 7 or 30 sachets',
    howTo: 'Squeeze one sachet onto your fingertips and smooth it over a dry or damp face. Leave it for about 30 seconds while it foams up on its own, then rinse with water.',
    details: [
      { label: 'Format', value: 'Single-use sachets' },
      { label: 'Pack sizes', value: '7 or 30 sachets' },
      { label: 'Good for', value: 'Gym, travel, humid days' },
      { label: 'Made in', value: 'Korea' },
    ],
    tags: ['Sachets', 'Travel', 'Gym bag'],
    faqs: [
      { q: 'How does it foam without lathering?', a: 'Smooth the cream over your face and leave it. Within about 30 seconds it starts to bubble up into a fine foam on its own, then you rinse it off.' },
      { q: 'Why sachets?', a: 'One sachet is one wash. Nothing leaks into your bag, nothing is shared from an open tub, and a box of seven covers a week of travel or gym days.' },
      { q: 'Can I use it in the morning?', a: 'Yes. In Korea it is sold as a morning pack you can do while you brush your teeth.' },
    ],
    pairsWith: ['cica-sunscreen-spf50', 'pure-essence'],
    available: true,
    priceConfirmed: true,
    variantLabel: 'Pack size',
    variants: [
      { sku: 'QF-7', label: '7 sachets', priceCents: 890 },
      { sku: 'QF-30', label: '30 sachets', priceCents: 3990 },
    ],
  },
  {
    slug: 'pure-essence',
    name: 'Pure Essence',
    short: 'Pure Essence',
    line: 'Rén',
    category: 'essence',
    aliases: ['essence', 'toner', 'serum', 'skincare', 'daily essence'],
    benefit: 'A clear, watery essence for the step after cleansing.',
    summary: 'The quiet one in the range. A clear daily essence for the step after cleansing.',
    body: [
      'A clear, watery essence in a 130 ml bottle, for the step between cleansing and everything else.',
      'In Korea it is shot in red light and silver ribbon, the darker side of the brand. Here it is simply the bottle on the shelf you reach for twice a day.',
    ],
    size: '130 ml',
    howTo: 'Pat a few drops into clean skin with your palms, then follow with the rest of your routine.',
    details: [
      { label: 'Size', value: '130 ml' },
      { label: 'Texture', value: 'Clear and watery' },
      { label: 'When', value: 'Morning and night, after cleansing' },
      { label: 'Made in', value: 'Korea' },
    ],
    tags: ['Daily', 'Lightweight', '130 ml'],
    faqs: [
      { q: 'Where does an essence go in my routine?', a: 'Straight after cleansing, before any serum, moisturiser or sunscreen. Pat a few drops in with your palms.' },
      { q: 'Is it sticky?', a: 'No. It is clear and watery, so it sinks in quickly and layers well under the rest of your routine.' },
    ],
    pairsWith: ['quick-foaming-skin-pack-cleanser-moist', 'cica-sunscreen-spf50'],
    available: true,
    priceConfirmed: true,
    variants: [{ sku: 'PE-130', label: '', priceCents: 3490 }],
  },
];

export const shop = {
  name: 'LuaRén Singapore',
  brand: 'LuaRén',
  tagline: 'From moon to you.',
  description:
    'The official Singapore shop of LuaRén, the Seoul brand of Korean skincare and colour. Lip & Cheek tint, Cica Sunscreen SPF50+, sachet cleanser and Pure Essence, delivered from Singapore.',
  seller: 'Live Brighter Pte. Ltd.',
  currency: 'SGD',
  paymentMethods: ['Card', 'PayNow', 'GrabPay'],
  deliveryFeeCents: 350,
  freeDeliveryFromCents: 4000,
  /** Working days to pack, and working days in transit. */
  handlingDays: [0, 2] as const,
  transitDays: [1, 3] as const,
  maxQtyPerLine: 10,
  returnDays: 14,
  returnCondition: 'unopened and unused, in the original packaging',
};

export const shopFaqs: { group: 'Ordering' | 'Delivery' | 'Products'; q: string; a: string }[] = [
  { group: 'Ordering', q: 'Is this the official LuaRén shop in Singapore?', a: `Yes. LuaRén Singapore is the brand's own shop here, run by ${shop.seller}. Every product comes from LuaRén in Seoul.` },
  { group: 'Ordering', q: 'How do I pay?', a: 'By card, PayNow or GrabPay. Payment is handled by Stripe, so we never see your card details.' },
  { group: 'Delivery', q: 'How much is delivery in Singapore?', a: 'Delivery is S$3.50, and free on orders from S$40.00. We deliver to Singapore addresses only.' },
  { group: 'Delivery', q: 'How long does delivery take?', a: 'Stock is held in Singapore, so orders are packed within 2 working days and usually arrive 1 to 3 working days after that. No waiting on a parcel from Korea.' },
  { group: 'Delivery', q: 'Can I return something?', a: `Yes, within ${shop.returnDays} days of delivery if it is ${shop.returnCondition}. If anything arrives damaged or wrong, we replace it.` },
  { group: 'Products', q: 'Are the products authentic?', a: "Yes. Everything is genuine LuaRén, made in Korea, and sold here as the brand's Singapore shop." },
  { group: 'Products', q: 'Which Lip & Cheek shade should I choose?', a: 'Try the shade finder: see all eight shades on real lips and on the face, or let it pick one for you.' },
  { group: 'Products', q: 'Is the Cica Sunscreen good for humid weather?', a: 'It is a light cream with SPF50+ and PA++++ that leaves no white cast and sits under makeup, which is why we lead with it in Singapore.' },
  { group: 'Ordering', q: 'How do I contact you?', a: 'Use the contact form on the website. For an order, include your order number from the confirmation page.' },
];

export const productUrl = (slug: string, sku?: string) => `${SITE}/products/${slug}${sku ? `?sku=${encodeURIComponent(sku)}` : ''}`;
