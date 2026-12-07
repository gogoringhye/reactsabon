import { memo, useState } from 'react';
import { Link } from 'react-router';
import { imagePath } from '../data/products.js';
import { CARD_SIZES, thumbnailSrcSet, warmImage } from '../lib/images.js';
import { formatPrice } from '../lib/shop.js';
import Icon from './Icon.jsx';

function ProductCard({ product: p, onAdd, onWish, wished, priority = false }) {
  const [showAlternate, setShowAlternate] = useState(false);
  const [alternateReady, setAlternateReady] = useState(false);
  const prepareDetail = () => warmImage(p.image);
  const prepareHover = (e) => {
    prepareDetail();
    if (e.pointerType !== 'touch' && p.alternate) setShowAlternate(true);
  };
  const prepareKeyboard = () => {
    prepareDetail();
    if (p.alternate) setShowAlternate(true);
  };
  return <article className="product-card">
    <div className="product-media">
      <Link to={`/products/${p.id}`} aria-label={`${p.name} ${p.size} 상세 보기`} onPointerEnter={prepareHover} onPointerDown={prepareDetail} onFocus={prepareKeyboard}>
        <img src={imagePath(p.image)} srcSet={thumbnailSrcSet(p.image)} sizes={CARD_SIZES} alt={`${p.name} ${p.size}`} width="547" height="547" loading={priority?'eager':'lazy'} decoding="async" />
        {p.alternate && showAlternate && <img className={`hover-image${alternateReady?' is-ready':''}`} src={imagePath(p.alternate)} srcSet={thumbnailSrcSet(p.alternate)} sizes={CARD_SIZES} alt="" aria-hidden="true" width="547" height="547" decoding="async" onLoad={()=>setAlternateReady(true)} />}
      </Link>
      {p.tag && <span className="product-tag">{p.tag}</span>}
      <button className={`icon-button product-wish ${wished?'selected':''}`} aria-label={`${p.name} ${wished?'관심 상품 해제':'관심 상품 추가'}`} aria-pressed={wished} onClick={()=>onWish(p.id)}><Icon name="heart" size={20} filled={wished}/></button>
    </div>
    <div className="product-info">
      <span className="product-en">{p.en}</span>
      <Link className="product-name" to={`/products/${p.id}`} onPointerEnter={prepareDetail} onPointerDown={prepareDetail} onFocus={prepareDetail}>{p.name}</Link>
      <span className="product-size">{p.size}</span>
      <div className="product-bottom"><strong>{formatPrice(p.price)}</strong><button className="quick-add" type="button" aria-label={`${p.name} 장바구니 담기`} onClick={()=>onAdd(p.id)}><Icon name="bag" size={18}/><Icon name="plus" size={12}/></button></div>
    </div>
  </article>;
}

export default memo(ProductCard);
