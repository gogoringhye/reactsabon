import { Link, useSearchParams } from 'react-router';
import { categories, products, imagePath } from '../data/products.js';
import { selectProducts } from '../lib/shop.js';
import ProductGrid from '../components/ProductGrid.jsx';
import Icon from '../components/Icon.jsx';
export default function Shop(props) {
  const [params,setParams]=useSearchParams();
  const requested=params.get('category')||'all';
  const category=categories.some(c=>c.id===requested)?requested:'all';
  const query=params.get('q')||'';
  const sort=['asc','desc'].includes(params.get('sort'))?params.get('sort'):'default';
  const items=selectProducts(products,{category,query,sort});
  const current=categories.find(c=>c.id===category);
  const update=(key,value)=>{setParams(prev=>{const next=new URLSearchParams(prev); if(!value||value==='all'||value==='default')next.delete(key);else next.set(key,value);return next;},{replace:key==='q'});};
  return <>
    <section className={`catalog-banner ${category==='holiday'?'holiday-catalog':''}`}><div className="wrap catalog-banner-inner"><div><p className="eyebrow">SABON / THE COLLECTIONS</p><h1>{current.en}<span>.</span></h1><p>{category==='all'?'모든 상품':`${current.label} 컬렉션`}</p></div>{category==='holiday'&&<img src={imagePath('holiday-beauty-box-scene')} alt="홀리데이 컬렉션" width="547" height="547" decoding="async"/>}</div></section>
    <section className="wrap section catalog-section"><div className="breadcrumb"><Link to="/">HOME</Link> / {current.en.toUpperCase()}</div><div className="category-tabs" aria-label="카테고리">{categories.map(c=><button key={c.id} onClick={()=>update('category',c.id)} aria-pressed={category===c.id} className={category===c.id?'active':''}>{c.label}</button>)}</div><div className="catalog-toolbar"><div className="catalog-search"><Icon name="search" size={20}/><input aria-label="상품명 검색" value={query} onChange={e=>update('q',e.target.value)} placeholder="상품명 또는 향 검색"/>{query&&<button className="icon-button" onClick={()=>update('q','')} aria-label="검색어 지우기"><Icon name="close" size={17}/></button>}</div><span className="result-count" aria-live="polite">{items.length} ITEMS</span><label className="sort-label">정렬 <select aria-label="상품 정렬" value={sort} onChange={e=>update('sort',e.target.value)}><option value="default">추천순</option><option value="asc">낮은 가격순</option><option value="desc">높은 가격순</option></select></label></div>{items.length?<ProductGrid items={items} priorityCount={4} {...props}/>:<div className="empty-state"><h2>검색 결과가 없습니다.</h2><p>다른 검색어나 카테고리를 선택해 보세요.</p><button className="button outline" onClick={()=>setParams({})}>필터 초기화</button></div>}</section>
  </>;
}
