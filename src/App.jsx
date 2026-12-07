import { useEffect,useState } from 'react';
import { Link,Route,Routes,useLocation } from 'react-router';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Icon from './components/Icon.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
import Wishlist from './pages/Wishlist.jsx';
import { products } from './data/products.js';
import { CART_KEY,WISH_KEY,parseCart,parseWish,addItem,changeQuantity,removeItem,getCartRows,getCartSummary,toggleWish } from './lib/shop.js';
function read(key,parser,fallback){try{return parser(localStorage.getItem(key),products);}catch{return fallback;}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{/* Keep React state if storage is unavailable. */}}
export default function App(){
 const [cart,setCart]=useState(()=>read(CART_KEY,parseCart,{}));
 const [wish,setWish]=useState(()=>read(WISH_KEY,parseWish,[]));
 const [toast,setToast]=useState(null);
 const {pathname}=useLocation();
 const rows=getCartRows(cart,products),summary=getCartSummary(rows);
 useEffect(()=>save(CART_KEY,cart),[cart]);
 useEffect(()=>save(WISH_KEY,wish),[wish]);
 useEffect(()=>window.scrollTo({top:0,left:0,behavior:'instant'}),[pathname]);
 useEffect(()=>{if(!toast)return;const timer=setTimeout(()=>setToast(null),3200);return()=>clearTimeout(timer);},[toast]);
 const onAdd=(id,amount=1)=>{if(!products.some(p=>p.id===id))return;setCart(prev=>addItem(prev,id,amount));setToast({text:'장바구니에 상품을 담았습니다.'});};
 const onWish=id=>{if(products.some(p=>p.id===id))setWish(prev=>toggleWish(prev,id));};
 const props={wish,onWish,onAdd};
 return <><a className="skip-link" href="#main-content">본문 바로가기</a><Header cartCount={summary.quantity} wishCount={wish.length}/><main id="main-content" tabIndex={-1}><Routes><Route path="/" element={<Home {...props}/>}/><Route path="/proc/2026-HOLIDAY.html" element={<Home {...props}/>}/><Route path="/shop" element={<Shop {...props}/>}/><Route path="/products/:id" element={<ProductDetail {...props}/>}/><Route path="/cart" element={<Cart rows={rows} summary={summary} onQuantity={(id,delta)=>setCart(prev=>changeQuantity(prev,id,(prev[id]??0)+delta))} onRemove={id=>setCart(prev=>removeItem(prev,id))} onClear={()=>setCart({})}/>}/><Route path="/wishlist" element={<Wishlist {...props}/>}/><Route path="*" element={<div className="wrap empty-state"><p className="eyebrow">404 / PAGE NOT FOUND</p><h1>페이지를 찾을 수 없습니다.</h1><Link className="button primary" to="/">홈으로 돌아가기</Link></div>}/></Routes></main><Footer/>{toast&&<div className="toast" role="status"><Icon name="check" size={20}/><span>{toast.text}</span><Link to="/cart" onClick={()=>setToast(null)}>확인</Link><button aria-label="알림 닫기" onClick={()=>setToast(null)}><Icon name="close" size={18}/></button></div>}</>;
}
