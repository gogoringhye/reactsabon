import ProductCard from './ProductCard.jsx';
export default function ProductGrid({ items, wish, onWish, onAdd }) {
  return <div className="product-grid">{items.map(p=><ProductCard key={p.id} product={p} wished={wish.includes(p.id)} onWish={onWish} onAdd={onAdd}/>)}</div>;
}
