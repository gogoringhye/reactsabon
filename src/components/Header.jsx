import { useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router';
import Icon from './Icon.jsx';
import Sound from '../holiday/Sound.jsx';
const links = [ ['HOLIDAY', '/shop?category=holiday'], ['SHOP ALL', '/shop'], ['BATH & BODY', '/shop?category=body'], ['HAND CARE', '/shop?category=hand'], ['FRAGRANCE', '/shop?category=fragrance'], ['GIFTS', '/shop?category=gift'], ['GIFT STUDIO', '/gift-studio'] ];
export default function Header({ cartCount, wishCount, sound, setSound }) {
  const [menu, setMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const activeCategory = new URLSearchParams(location.search).get('category') || 'all';
  const isActive = (to) => to === '/gift-studio' ? location.pathname === to : location.pathname === '/shop' && (new URLSearchParams(to.split('?')[1]).get('category') || 'all') === activeCategory;
  function submit(e) { e.preventDefault(); setSearchOpen(false); setMenu(false); navigate(query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop'); }
  return <header className="site-header">
    <div className="notice">UNWRAP THE MAGIC <span aria-hidden="true">·</span> 향기로 전하는 특별한 선물</div>
    <div className="header-main wrap">
      <button type="button" className="icon-button menu-button" aria-label={menu?'메뉴 닫기':'메뉴 열기'} aria-expanded={menu} onClick={()=>{setMenu(!menu);setSearchOpen(false);}}><Icon name={menu?'close':'menu'}/></button>
      <div className="header-left"><span>BATH, BODY & FRAGRANCE</span></div>
      <Link className="wordmark" to="/" onClick={()=>{setMenu(false);setSearchOpen(false);}} aria-label="SABON 홈">SABON</Link>
      <div className="header-actions">
        <Sound enabled={sound} onChange={setSound}/>
        <button type="button" className="icon-button" aria-label="상품 검색" aria-expanded={searchOpen} onClick={()=>{setSearchOpen(!searchOpen);setMenu(false);}}><Icon name={searchOpen?'close':'search'}/></button>
        <NavLink className="icon-button count-icon wish-nav" to="/wishlist" aria-label={`관심 상품 ${wishCount}개`} onClick={()=>{setSearchOpen(false);setMenu(false);}}><Icon name="heart"/>{wishCount>0&&<span>{wishCount}</span>}</NavLink>
        <NavLink className="icon-button count-icon" to="/cart" aria-label={`장바구니 ${cartCount}개`} onClick={()=>{setSearchOpen(false);setMenu(false);}}><Icon name="bag"/><span>{cartCount}</span></NavLink>
      </div>
    </div>
    <nav className={`site-nav ${menu?'is-open':''}`} aria-label="상품 카테고리">{links.map(([label,to])=><Link className={`${label==='HOLIDAY'?'holiday-link':''} ${isActive(to)?'active':''}`} key={to} to={to} onClick={()=>setMenu(false)}>{label}</Link>)}<Link className="mobile-wishlist" to="/wishlist" onClick={()=>setMenu(false)}>WISHLIST</Link></nav>
    {searchOpen && <form className="header-search wrap" onSubmit={submit}><label className="sr-only" htmlFor="header-query">상품 검색어</label><input id="header-query" autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="상품명 또는 향 검색"/><button className="button primary" type="submit">검색 <Icon name="search" size={18}/></button></form>}
  </header>;
}
