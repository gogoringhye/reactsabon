import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync,readFileSync } from 'node:fs';
import { products, imagePath } from '../src/data/products.js';
import { selectProducts,addItem,changeQuantity,removeItem,getCartRows,getCartSummary,parseCart,parseWish,toggleWish } from '../src/lib/shop.js';
test('all products have unique IDs, valid prices and local images',()=>{assert.equal(new Set(products.map(p=>p.id)).size,products.length);for(const p of products){assert.ok(p.price>0);for(const f of [p.image,p.alternate].filter(Boolean)){assert.ok(existsSync(new URL(`../public/images/${f}.webp`,import.meta.url)),f);assert.equal(imagePath(f),`/images/${f}.webp`);}}});
test('holiday filter, English/Korean keyword and price sorting',()=>{const selected=selectProducts(products,{category:'holiday',query:'골든시트러스',sort:'asc'});assert.ok(selected.length>=3);assert.ok(selected.every(p=>p.holiday&&p.name.includes('골든시트러스')));assert.deepEqual(selected.map(p=>p.price),selected.map(p=>p.price).sort((a,b)=>a-b));assert.equal(selectProducts(products,{query:'Rose Tea'}).length,1);assert.deepEqual(selectProducts(products,{query:'nonexistent'}),[]);});
test('cart additions are immutable and limited to 99',()=>{const original={1:2};assert.deepEqual(addItem(original,1,4),{1:6});assert.deepEqual(original,{1:2});assert.equal(addItem({1:98},1,5)[1],99);assert.equal(addItem(original,1,-1),original);});
test('quantity updates reject invalid values; removing returns new cart',()=>{const original={1:2,2:3};assert.deepEqual(changeQuantity(original,1,4),{1:4,2:3});assert.equal(changeQuantity(original,1,0),original);assert.deepEqual(removeItem(original,1),{2:3});});
test('cart total equals line subtotals',()=>{assert.deepEqual(getCartSummary(getCartRows({1:2,3:1},products)),{quantity:3,total:255000});});
test('cart parsing rejects malformed data and unknown products',()=>{assert.deepEqual(parseCart('{broken',products),{});assert.deepEqual(parseCart(JSON.stringify({1:2,3:100,999:5,4:'1'}),products),{1:2});});
test('wishlist toggle, deduplication and data validation',()=>{assert.deepEqual(toggleWish([1],2),[1,2]);assert.deepEqual(toggleWish([1,2],1),[2]);assert.deepEqual(parseWish('[1,1,2,999,"3"]',products),[1,2]);assert.deepEqual(parseWish('{}',products),[]);});
test('Netlify SPA redirect exists',()=>{assert.equal(readFileSync(new URL('../public/_redirects',import.meta.url),'utf8').trim(),'/* /index.html 200');});

test('responsive product image variants exist',()=>{
  for (const p of products) for (const name of [p.image,p.alternate].filter(Boolean)) for (const width of [320,400]) {
    assert.ok(existsSync(new URL(`../public/images/${name}-${width}.webp`,import.meta.url)),`${name}-${width}`);
  }
});
test('Netlify response headers include cache and local resource restrictions',()=>{
  const headers=readFileSync(new URL('../public/_headers',import.meta.url),'utf8');
  assert.match(headers,/\/images\/\*\s+Cache-Control: public, max-age=86400/);
  assert.match(headers,/img-src 'self' data:/);
  assert.match(headers,/form-action 'none'/);
});
test('visible source excludes year, development labels, off-site links and native dialogs',()=>{
  const files=['../index.html','../src/App.jsx','../src/components/Footer.jsx','../src/components/Header.jsx','../src/components/ProductCard.jsx','../src/pages/Home.jsx','../src/pages/Shop.jsx','../src/pages/ProductDetail.jsx','../src/pages/Cart.jsx','../src/pages/Wishlist.jsx','../src/data/products.js'];
  for(const file of files){const text=readFileSync(new URL(file,import.meta.url),'utf8');assert.doesNotMatch(text,/2026|사용자가 제공|학습용|연습용|React Study|공식 참고 페이지|예시 가격|https?:\/\/|\b(?:alert|confirm|prompt|window\.open)\s*\(/,file);}
});
