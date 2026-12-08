import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getVisibleProducts, normalizeProduct } from '../src/utils/products.js';

const p = (o) => ({ id: o.id, name: o.name ?? o.id, status: 'published', ...o });

test('only published products are visible', () => {
  const out = getVisibleProducts([
    p({ id: 'a' }),
    p({ id: 'b', status: 'draft' }),
    p({ id: 'c', status: 'inactive' }),
    p({ id: 'd', status: 'Published' }),
    { id: 'e', name: 'No status' },
  ]);
  assert.deepEqual(out.map((x) => x.id), ['a', 'd']);
});

test('sorted by displayOrder, ties keep file order, missing order goes last', () => {
  const out = getVisibleProducts([
    p({ id: 'none' }),
    p({ id: 'three', displayOrder: 3 }),
    p({ id: 'one', displayOrder: 1 }),
    p({ id: 'oneB', displayOrder: 1 }),
    p({ id: 'two', displayOrder: '2' }),
  ]);
  assert.deepEqual(out.map((x) => x.id), ['one', 'oneB', 'two', 'three', 'none']);
});

test('handles empty, invalid and partial data', () => {
  assert.deepEqual(getVisibleProducts([]), []);
  assert.deepEqual(getVisibleProducts(null), []);
  assert.deepEqual(getVisibleProducts({ not: 'array' }), []);
  assert.deepEqual(getVisibleProducts([null, 5, 'x', { status: 'published' }]), []);
  const n = normalizeProduct({ name: ' Rose Kulfi ', ingredients: 'milk' });
  assert.equal(n.id, 'rose-kulfi');
  assert.deepEqual(n.ingredients, []);
  assert.equal(n.featured, false);
  assert.equal(n.accent, '');
  assert.equal(normalizeProduct({ name: 'x', accent: '#F0B84A' }).accent, '#F0B84A');
  assert.equal(normalizeProduct({ name: 'x', accent: 'red;background:url(x)' }).accent, '');
});

test('supports any number of products (e.g. a 9th flavour)', () => {
  const many = Array.from({ length: 50 }, (_, i) => p({ id: `f${i}`, displayOrder: 50 - i }));
  const out = getVisibleProducts(many);
  assert.equal(out.length, 50);
  assert.equal(out[0].id, 'f49');
});

test('shipped products.json shows 8 published flavours in order', () => {
  const data = JSON.parse(readFileSync(new URL('../public/data/products.json', import.meta.url)));
  const out = getVisibleProducts(data);
  assert.equal(out.length, 8);
  assert.equal(out[0].id, 'kesar-dry-fruit');
  assert.ok(!out.some((x) => x.status !== 'published'));
});
