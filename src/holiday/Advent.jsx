import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { products, imagePath } from '../data/products.js';
import { formatPrice } from '../lib/shop.js';
import Ornament from './Ornament.jsx';
import HolidayDialog from './Dialog.jsx';
import Icon from '../components/Icon.jsx';
import { doorKey, doors, selectOpened } from './data.js';
import { playChime } from './Sound.jsx';
export default function Advent({onAdd,sound}){
  const [opened,setOpened]=useState(()=>{try{return selectOpened(localStorage.getItem(doorKey))}catch{return []}});
  const [active,setActive]=useState(null);const [pending,setPending]=useState(null);const [notes,setNotes]=useState(false);const timer=useRef(0);
  useEffect(()=>{try{localStorage.setItem(doorKey,JSON.stringify(opened))}catch{}},[opened]);
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  function openDoor(d){clearTimeout(timer.current);playChime(sound);setNotes(false);setOpened(prev=>prev.includes(d.id)?prev:[...prev,d.id]);if(opened.includes(d.id)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){setPending(null);setActive(d);return;}setPending(d.id);timer.current=setTimeout(()=>{setActive(d);setPending(null)},360);}
  const product=active?.kind==='product'?products.find(p=>p.id===active.productId):null;
  return <section className="advent-section" id="advent" aria-labelledby="advent-heading"><div className="wrap section">
    <div className="advent-heading"><p className="season-kicker"><Ornament size={15}/> SEVEN DAYS OF WONDER</p><h2 id="advent-heading">The advent <i>calendar.</i></h2><p>일곱 개의 문 뒤에 숨은 작은 기쁨. 오늘의 선물과 홀리데이 메시지를 발견하세요.</p><div className="advent-progress"><span>{opened.length} / {doors.length} OPENED</span><div className="advent-progress-track"><i style={{width:`${opened.length/doors.length*100}%`}}/></div></div></div>
    <div className="advent-grid">{doors.map(d=>{const isOpen=opened.includes(d.id);const p=products.find(p=>p.id===d.productId);return <button type="button" key={d.id} className={`advent-door door-${d.id}${isOpen?' is-open':''}`} aria-label={`${d.id}번 문 ${isOpen?'다시 보기':'열기'}`} onClick={()=>openDoor(d)} disabled={pending!==null}>
      <div className="door-reveal">{p?<img src={imagePath(`${p.image}-320`)} alt="" loading="lazy" decoding="async"/>:<Ornament name={d.motif} size={52}/>}<span>{isOpen?'발견한 선물':'HOLIDAY'}</span></div>
      <div className="door-front"><span className="door-corner">✧</span><span className="door-number">0{d.id}</span><Ornament name={d.motif} size={d.id===7?43:35}/><span className="door-label">OPEN THE DOOR</span></div><span className="door-open-label">{isOpen?'다시 보기':'열기'}</span>
    </button>})}</div>
    <p className="advent-footnote">모든 문은 날짜에 관계없이 열어볼 수 있습니다.</p></div>
    {active&&<HolidayDialog title={`${active.id}번 홀리데이 선물`} onClose={()=>setActive(null)} className="advent-dialog"><div className="advent-modal-heading"><p className="eyebrow">DOOR 0{active.id} / THE HOLIDAY EDIT</p><h2>{active.title}.</h2></div>
      {product?<div className="advent-product"><button type="button" className={`scent-preview${notes?' is-scented':''}`} onClick={()=>setNotes(v=>!v)} aria-pressed={notes} aria-label={`${active.note} 향기 테마 보기`}><img src={imagePath(product.image)} alt={product.name} decoding="async"/><span className="scent-ring ring-one"/><span className="scent-ring ring-two"/><span className="scent-ring ring-three"/><span className="scent-label">{notes?active.note:'DISCOVER THE SCENT'}</span></button><div><p className="eyebrow">{active.note}</p><h3>{product.name}</h3><p>{product.size}</p><strong>{formatPrice(product.price)}</strong><p>{product.description}</p><button className="button primary gold-shimmer" onClick={()=>{onAdd(product.id);setActive(null);}}>바로 선물하기 <Icon name="bag" size={17}/></button><Link className="text-link" to={`/products/${product.id}`} onClick={()=>setActive(null)}>상품 자세히 보기 <Icon name="right" size={17}/></Link></div></div>:active.kind==='coupon'?<div className="coupon-reveal"><Ornament name="gift" size={50}/><h3>5% HOLIDAY</h3><p className="coupon-code">{active.code}</p><p>프로모션 체험용 쿠폰입니다. 실제 구매 및 할인에는 사용할 수 없습니다.</p><Link className="button primary" to="/shop?category=gift" onClick={()=>setActive(null)}>기프트 둘러보기</Link></div>:<div className="message-reveal"><Ornament size={45}/><p>{active.message}</p><Link className="button primary" to="/gift-studio" onClick={()=>setActive(null)}>나만의 카드 만들기 <Icon name="right" size={17}/></Link></div>}
    </HolidayDialog>}
  </section>;
}
