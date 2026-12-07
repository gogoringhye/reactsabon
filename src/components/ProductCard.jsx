import { Link } from 'react-router';
import { imagePath } from '../data/products.js';
import { formatPrice } from '../lib/shop.js';
import Icon from './Icon.jsx';
export default function ProductCard({ product: p, onAdd, onWish, wished }) {
  return <article className="product-card">
    <div className="product-media">
      <Link to={`/products/${p.id}`} aria-label={`${p.name} ${p.size} 상세 보기`}>
        <img src={imagePath(p.image)} alt={`${p.name} ${p.size}`} width="547" height="547" loading="lazy" />
        {p.alternate && <img className="hover-image" src={imagePath(p.alternate)} alt="" aria-hidden="true" width="547" height="547" loading="lazy"/>}
      </Link>
      {p.tag && <span className="product-tag">{p.tag}</span>}
      <button className={`icon-button product-wish ${wished?'selected':''}`} aria-label={`${p.name} ${wished?'관심 상품 해제':'관심 상품 추가'}`} aria-pressed={wished} onClick={()=>onWish(p.id)}><Icon name="heart" size={20} filled={wished}/></button>
    </div>
    <div className="product-info"><span className="product-en">{p.en}</span><Link className="product-name" to={`/products/${p.id}`}>{p.name}</Link><span className="product-size">{p.size}{p.demoPrice?' · 예시 가격':''}</span><div className="product-bottom"><strong>{formatPrice(p.price)}</strong><button className="quick-add" type="button" aria-label={`${p.name} 장바구니 담기`} onClick={()=>onAdd(p.id)}><Icon name="bag" size={18}/><Icon name="plus" size={12}/></button></div></div>
  </article>;
}
