/**
 * Resolve a path from products.json / content files against the site's base
 * URL so it works both locally ("/") and on GitHub Pages ("/<repo>/").
 * Accepts "images/x.webp", "/images/x.webp" or a full https:// URL.
 */
export function assetUrl(path) {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return import.meta.env.BASE_URL + path.replace(/^\.?\//, '');
}
