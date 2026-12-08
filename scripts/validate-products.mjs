// Checks public/data/products.json before every build, so a typo in the file
// fails the GitHub Action with a clear message instead of breaking the site.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = join(root, 'public/data/products.json');
const errors = [];
const warnings = [];

let data;
try {
  data = JSON.parse(readFileSync(file, 'utf8'));
} catch (e) {
  console.error(`\n✖ products.json is not valid JSON:\n  ${e.message}\n  Tip: check for a missing comma or an extra comma after the last item.\n`);
  process.exit(1);
}

if (!Array.isArray(data)) {
  console.error('\n✖ products.json must be a list: it should start with [ and end with ].\n');
  process.exit(1);
}

const ids = new Set();
const STATUSES = ['published', 'draft', 'inactive'];
data.forEach((p, i) => {
  const at = `Product #${i + 1}${p && p.name ? ` (${p.name})` : ''}`;
  if (!p || typeof p !== 'object') return errors.push(`${at}: must be an object { ... }`);
  if (!p.id) errors.push(`${at}: missing "id"`);
  else if (ids.has(p.id)) errors.push(`${at}: duplicate id "${p.id}"`);
  else ids.add(p.id);
  if (!p.name) errors.push(`${at}: missing "name"`);
  if (p.status && !STATUSES.includes(String(p.status).toLowerCase()))
    warnings.push(`${at}: status "${p.status}" – only "published" is shown on the site`);
  if (p.ingredients !== undefined && !Array.isArray(p.ingredients))
    errors.push(`${at}: "ingredients" must be a list, e.g. ["Milk", "Saffron"]`);
  if (p.displayOrder !== undefined && !Number.isFinite(Number(p.displayOrder)))
    errors.push(`${at}: "displayOrder" must be a number`);
  if (!p.image) warnings.push(`${at}: no "image" – a placeholder will be shown`);
  else if (!/^https?:/.test(p.image) && !existsSync(join(root, 'public', p.image.replace(/^\.?\//, ''))))
    warnings.push(`${at}: image "${p.image}" not found in public/ – a placeholder will be shown`);
});

warnings.forEach((w) => console.warn(`⚠ ${w}`));
if (errors.length) {
  console.error(`\n✖ products.json has ${errors.length} problem(s):`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}
const published = data.filter((p) => String(p.status).toLowerCase() === 'published').length;
console.log(`✔ products.json OK – ${data.length} products, ${published} published`);
