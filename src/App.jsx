import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Icon from './components/Icon.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
import Wishlist from './pages/Wishlist.jsx';
import GiftStudio from './holiday/GiftStudio.jsx';
import { products } from './data/products.js';
import { CART_KEY, WISH_KEY, parseCart, parseWish, addItem, changeQuantity, removeItem, getCartRows, getCartSummary, toggleWish } from './lib/shop.js';

function read(key, parser, fallback) {
  try { return parser(localStorage.getItem(key), products); } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be unavailable. */ }
}
const productIds = new Set(products.map(p => p.id));
const pageTitles = { '/': 'Holiday Collection', '/shop': 'Shop', '/wishlist': 'Wishlist', '/cart': 'Shopping Bag', '/gift-studio': 'Gift Studio' };

export default function App() {
  const [cart, setCart] = useState(() => read(CART_KEY, parseCart, {}));
  const [wish, setWish] = useState(() => read(WISH_KEY, parseWish, []));
  const [toast, setToast] = useState(null);
  const [sound, setSound] = useState(false);
  const { pathname } = useLocation();
  const rows = useMemo(() => getCartRows(cart, products), [cart]);
  const summary = useMemo(() => getCartSummary(rows), [rows]);

  useEffect(() => save(CART_KEY, cart), [cart]);
  useEffect(() => save(WISH_KEY, wish), [wish]);
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const product = products.find(p => pathname === `/products/${p.id}`);
    document.title = `${product?.name || pageTitles[pathname] || 'Page not found'} | SABON`;
  }, [pathname]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const onAdd = useCallback((id, amount = 1) => {
    if (!productIds.has(id)) return;
    setCart(prev => addItem(prev, id, amount));
    setToast({ text: '장바구니에 담았습니다.' });
  }, []);
  const onWish = useCallback(id => {
    if (productIds.has(id)) setWish(prev => toggleWish(prev, id));
  }, []);
  const onQuantity = useCallback((id, delta) => setCart(prev => changeQuantity(prev, id, (prev[id] ?? 0) + delta)), []);
  const onRemove = useCallback(id => setCart(prev => removeItem(prev, id)), []);
  const onClear = useCallback(() => { setCart({}); setToast(null); }, []);
  const props = { wish, onWish, onAdd };

  return <>
    <a className="skip-link" href="#main-content">본문 바로가기</a>
    <Header cartCount={summary.quantity} wishCount={wish.length} sound={sound} setSound={setSound}/>
    <main id="main-content" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<Home {...props} sound={sound}/>}/>
        <Route path="/proc/:slug" element={<Navigate to="/" replace/>}/>
        <Route path="/shop" element={<Shop {...props}/>}/>
        <Route path="/products/:id" element={<ProductDetail {...props}/>}/>
        <Route path="/gift-studio" element={<GiftStudio onAdd={onAdd} sound={sound}/>}/>
        <Route path="/cart" element={<Cart rows={rows} summary={summary} onQuantity={onQuantity} onRemove={onRemove} onClear={onClear}/>}/>
        <Route path="/wishlist" element={<Wishlist {...props}/>}/>
        <Route path="*" element={<div className="wrap empty-state"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>페이지를 찾을 수 없습니다.</h1><Link className="button primary" to="/">홈으로 돌아가기</Link></div>}/>
      </Routes>
    </main>
    <Footer/>
    {toast && <div className="toast" role="status"><Icon name="check" size={18}/><span>{toast.text}</span><Link to="/cart" onClick={()=>setToast(null)}>장바구니 보기</Link><button type="button" aria-label="알림 닫기" onClick={()=>setToast(null)}><Icon name="close" size={16}/></button></div>}
  </>;
}
