export const CART_KEY = 'sabon-study-cart-v1';
export const WISH_KEY = 'sabon-study-wish-v1';
export const MAX_QUANTITY = 99;
const priceFormatter = new Intl.NumberFormat('ko-KR');
export const formatPrice = (price) => `${priceFormatter.format(price)}원`;
export function selectProducts(products, { query = '', category = 'all', sort = 'default' } = {}) {
  const keyword = query.trim().toLowerCase();
  const result = products.filter((p) => (category === 'all' || (category === 'holiday' ? p.holiday : p.category === category)) && `${p.name} ${p.en} ${p.size}`.toLowerCase().includes(keyword));
  if (sort === 'asc') return result.sort((a,b) => a.price-b.price);
  if (sort === 'desc') return result.sort((a,b) => b.price-a.price);
  return result;
}
export function addItem(cart, id, amount = 1) {
  if (!Number.isInteger(amount) || amount < 1) return cart;
  return { ...cart, [id]: Math.min(MAX_QUANTITY, (cart[id] ?? 0) + amount) };
}
export function changeQuantity(cart, id, quantity) {
  if (!Object.hasOwn(cart, id) || !Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) return cart;
  return { ...cart, [id]: quantity };
}
export function removeItem(cart, id) { const { [id]: removed, ...remaining } = cart; return remaining; }
export function getCartRows(cart, products) { return products.filter(p => cart[p.id] > 0).map(p => ({ ...p, quantity: cart[p.id], subtotal: p.price*cart[p.id] })); }
export function getCartSummary(rows) { return rows.reduce((s,p) => ({ quantity: s.quantity+p.quantity, total: s.total+p.subtotal }), {quantity:0,total:0}); }
export function parseCart(raw, products) {
  try { const saved = JSON.parse(raw ?? '{}'); if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
    return Object.fromEntries(products.flatMap(({id}) => Number.isInteger(saved[id]) && saved[id]>=1 && saved[id]<=MAX_QUANTITY ? [[id,saved[id]]] : []));
  } catch { return {}; }
}
export function parseWish(raw, products) {
  try { const saved = JSON.parse(raw ?? '[]'); if (!Array.isArray(saved)) return []; const valid = new Set(products.map(p => p.id)); return [...new Set(saved.filter(id => valid.has(id)))]; } catch { return []; }
}
export function toggleWish(ids, id) { return ids.includes(id) ? ids.filter(x=>x!==id) : [...ids,id]; }
