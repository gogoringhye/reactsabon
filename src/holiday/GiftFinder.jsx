import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import ProductGrid from '../components/ProductGrid.jsx';
import { products } from '../data/products.js';
import { budgets, selectBudget } from './data.js';
import Ornament from './Ornament.jsx';
import Icon from '../components/Icon.jsx';
export default function GiftFinder(props){
  const [budget,setBudget]=useState('under50');const [expanded,setExpanded]=useState(false);
  const matches=useMemo(()=>selectBudget(products,budget),[budget]);
  return <section className="wrap section gift-finder" id="gift-finder"><div className="finder-header"><div><p className="eyebrow">THE ART OF GIVING / GIFT FINDER</p><h2>A gift for <i>every wish.</i></h2><p>선물하고 싶은 마음에 맞추어, 예산별 기프트를 찾아보세요.</p></div><Link className="text-link" to="/gift-studio">기프트 포장 꾸미기 <Icon name="right" size={18}/></Link></div>
    <div className="gift-tags" aria-label="선물 예산 선택">{budgets.map(b=><button className={`gift-tag${budget===b.id?' selected-budget':''}`} key={b.id} type="button" aria-pressed={budget===b.id} onClick={()=>{setBudget(b.id);setExpanded(false);}}><Ornament name="gift" size={25}/><span><strong>{b.label}</strong><small>{b.en}</small></span><span className="tag-hole" aria-hidden="true"/></button>)}</div>
    <div className="finder-count"><span>GIFT SELECTION</span><span>{matches.length}개의 추천 상품</span></div><ProductGrid items={expanded?matches:matches.slice(0,4)} {...props}/>{matches.length>4&&<button type="button" className="button outline finder-more" onClick={()=>setExpanded(v=>!v)}>{expanded?'간략히 보기':'추천 상품 더 보기'} <Icon name={expanded?'minus':'plus'} size={17}/></button>}
  </section>;
}
