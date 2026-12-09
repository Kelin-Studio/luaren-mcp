import { AS_OF, productUrl, products, shades, type Product, type Variant } from '../data/catalogue.js';
import { ToolError } from './args.js';

export const TO_CONFIRM = 'price to be confirmed';

export const sgd = (cents: number) => `S$${(cents / 100).toFixed(2)}`;

/** A price is shown only when the shop has confirmed it. */
export function priceOf(p: Product, v: Variant): { price_sgd: number | null; price: string } {
  return p.priceConfirmed ? { price_sgd: v.priceCents / 100, price: sgd(v.priceCents) } : { price_sgd: null, price: TO_CONFIRM };
}

export function variantView(p: Product, v: Variant) {
  return { sku: v.sku, option: v.label || null, ...priceOf(p, v), url: productUrl(p.slug, v.sku) };
}

export function priceRange(p: Product): string {
  if (!p.priceConfirmed) return TO_CONFIRM;
  const cents = p.variants.map((v) => v.priceCents);
  const min = Math.min(...cents);
  const max = Math.max(...cents);
  return min === max ? sgd(min) : `${sgd(min)} to ${sgd(max)}`;
}

export function summaryView(p: Product) {
  return {
    slug: p.slug,
    name: p.name,
    line: p.line,
    size: p.size,
    benefit: p.benefit,
    price: priceRange(p),
    in_stock_in_singapore: p.available,
    url: productUrl(p.slug),
  };
}

export function fullView(p: Product) {
  return {
    ...summaryView(p),
    summary: p.summary,
    description: p.body,
    details: p.details,
    how_to_use: p.howTo,
    ingredients: p.ingredients ?? 'Full ingredient list not published yet. Check the pack.',
    ingredients_note: p.ingredients ? 'Key ingredients as written on the pack. The full list is on the pack.' : undefined,
    option_label: p.variantLabel ?? null,
    options: p.variants.map((v) => variantView(p, v)),
    shades: p.category === 'lip-tint' ? shades.map(({ code, name, look, note }) => ({ code, name, look, note })) : undefined,
    questions: p.faqs,
    pairs_well_with: p.pairsWith.map((s) => getProduct(s)?.name).filter(Boolean),
    as_of: AS_OF,
  };
}

export function getProduct(slugOrName: string): Product | undefined {
  const q = slugOrName.trim().toLowerCase();
  return products.find((p) => p.slug === q || p.name.toLowerCase() === q || p.short.toLowerCase() === q);
}

/** Find a product from a slug, a name or a few words. Throws a ToolError listing the choices when nothing fits. */
export function needProduct(input: string): Product {
  const exact = getProduct(input);
  if (exact) return exact;
  const hit = searchProducts(input)[0];
  if (hit) return hit.product;
  throw new ToolError(`No LuaRén product matches "${input}". Products: ${products.map((p) => p.slug).join(', ')}.`);
}

const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9+ ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

/** Score each product by how many query words appear in its name, aliases, tags and copy. Name hits count most. */
export function searchProducts(query: string): { product: Product; score: number }[] {
  const q = words(query);
  if (q.length === 0) return products.map((product) => ({ product, score: 1 }));
  const out = products.map((product) => {
    const names = words(`${product.name} ${product.short} ${product.slug}`);
    const alias = words(`${product.aliases.join(' ')} ${product.tags.join(' ')} ${product.category}`);
    const text = words(`${product.benefit} ${product.summary} ${product.ingredients ?? ''} ${product.body.join(' ')}`);
    let score = 0;
    for (const w of q) {
      if (names.includes(w)) score += 5;
      else if (alias.includes(w)) score += 3;
      else if (text.includes(w)) score += 1;
    }
    return { product, score };
  });
  return out.filter((r) => r.score > 0).sort((a, b) => b.score - a.score);
}
