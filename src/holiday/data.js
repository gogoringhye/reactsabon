export const budgets = [
  { id: 'under50', label: '5만 원 미만', en: 'Under ₩50,000', min: 0, max: 50000 },
  { id: '50to100', label: '5만–10만 원', en: '₩50,000 — ₩99,999', min: 50000, max: 100000 },
  { id: 'over100', label: '10만 원 이상', en: 'Over ₩100,000', min: 100000, max: Infinity },
];
export const doors = [
  { id: 1, kind: 'product', productId: 5, motif: 'star', title: 'A little warmth', note: 'Golden Citrus' },
  { id: 2, kind: 'product', productId: 8, motif: 'gift', title: 'Two little treasures', note: 'Golden Citrus' },
  { id: 3, kind: 'message', motif: 'candle', title: 'A wish for you', message: '당신의 모든 계절이 따뜻한 기억으로 가득하기를.' },
  { id: 4, kind: 'product', productId: 2, motif: 'ornament', title: 'The floral voyage', note: 'Delicate Jasmine' },
  { id: 5, kind: 'coupon', motif: 'star', title: 'A little surprise', code: 'HOLIDAY5' },
  { id: 6, kind: 'product', productId: 1, motif: 'gift', title: 'The grand gift', note: 'Holiday Collection' },
  { id: 7, kind: 'product', productId: 12, motif: 'tree', title: 'A lasting memory', note: 'Desert of Roses' },
];
export const wrapColors = [
  { id: 'burgundy', label: '벨벳 버건디', color: '#4A151B', dark: '#321015', light: '#64242D' },
  { id: 'pine', label: '미드나이트 그린', color: '#132924', dark: '#0C1D19', light: '#29463C' },
  { id: 'cream', label: '스노위 크림', color: '#FAF7F2', dark: '#BDB29E', light: '#FFFCF7' },
];
export const ribbonColors = [
  { id: 'gold', label: '샴페인 골드', color: '#D8B878' },
  { id: 'burgundy', label: '딥 버건디', color: '#4A151B' },
  { id: 'pine', label: '파인 그린', color: '#132924' },
];
export const giftContents = {
  1: '홀리데이 바디케어 기프트 셀렉션',
  2: '샤워오일 · 바디스크럽 · 바디로션',
  8: '샤워오일 · 바디로션',
};
export function selectBudget(products, id) {
  const budget = budgets.find(b => b.id === id) || budgets[0];
  return products.filter(p => p.price >= budget.min && p.price < budget.max)
    .sort((a,b) => Number(Boolean(b.holiday))-Number(Boolean(a.holiday)) || a.price-b.price);
}
export function selectOpened(raw) {
  try {
    const values=JSON.parse(raw ?? '[]');
    return Array.isArray(values)?[...new Set(values.filter(id=>doors.some(d=>d.id===id)))]:[];
  } catch { return []; }
}
export const doorKey = 'sabon-holiday-doors-v1';
export const introKey = 'sabon-holiday-unwrapped-v1';
