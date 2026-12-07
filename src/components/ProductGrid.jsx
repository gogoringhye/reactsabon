import ProductCard from './ProductCard.jsx';
export default function ProductGrid({ items, wish, onWish, onAdd, priorityCount = 0 }) {
  return <div className="product-grid">{items.map((p,index)=><ProductCard key={p.id} product={p} priority={index<priorityCount} wished={wish.includes(p.id)} onWish={onWish} onAdd={onAdd}/>)}</div>;
}
