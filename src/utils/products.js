/**
 * Pure helpers for product data. Kept framework-free so they can be unit
 * tested with `node --test` and reused by the validation script.
 */

export const PUBLISHED = 'published';

/** Make a product safe to render, whatever shape the JSON entry has. */
export function normalizeProduct(raw, index = 0) {
  const p = raw && typeof raw === 'object' ? raw : {};
  const name = typeof p.name === 'string' ? p.name.trim() : '';
  const order = Number(p.displayOrder);
  return {
    id: String(p.id ?? '').trim() || slugify(name) || `product-${index + 1}`,
    name,
    description: typeof p.description === 'string' ? p.description.trim() : '',
    details: typeof p.details === 'string' ? p.details.trim() : '',
    image: typeof p.image === 'string' ? p.image.trim() : '',
    // Optional backdrop colour for the flavour card, e.g. "#F0B84A".
    accent: typeof p.accent === 'string' && /^#[0-9a-f]{3,8}$/i.test(p.accent.trim()) ? p.accent.trim() : '',
    ingredients: Array.isArray(p.ingredients)
      ? p.ingredients.map((i) => String(i).trim()).filter(Boolean)
      : [],
    status: typeof p.status === 'string' ? p.status.trim().toLowerCase() : '',
    featured: p.featured === true,
    displayOrder: Number.isFinite(order) ? order : Number.MAX_SAFE_INTEGER,
    _index: index,
  };
}

/**
 * Published products only, sorted by displayOrder (ties keep JSON order).
 * Entries without a name are skipped so a half-finished entry never shows.
 */
export function getVisibleProducts(data) {
  if (!Array.isArray(data)) return [];
  return data
    .map(normalizeProduct)
    .filter((p) => p.status === PUBLISHED && p.name)
    .sort((a, b) => a.displayOrder - b.displayOrder || a._index - b._index);
}

export function slugify(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
