import { Link } from 'react-router';
import { products } from '../data/products.js';
import ProductGrid from '../components/ProductGrid.jsx';
import Icon from '../components/Icon.jsx';
export default function Wishlist(props){const items=products.filter(p=>props.wish.includes(p.id));return <section className="wrap section wish-section"><div className="breadcrumb"><Link to="/">HOME</Link> / WISHLIST</div><div className="section-heading"><div><p className="eyebrow">FAVOURITES</p><h1>My wishlist<span>.</span></h1><p>나만의 관심 상품 {items.length}개</p></div></div>{items.length?<ProductGrid items={items} priorityCount={4} {...props}/>:<div className="empty-state"><Icon name="heart" size={36}/><h2>아직 관심 상품이 없습니다.</h2><Link to="/shop" className="button primary">상품 둘러보기</Link></div>}</section>}
