import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { warmImage, warmWhenIdle } from '../lib/images.js';
import { imagePath } from '../data/products.js';
import Ornament from './Ornament.jsx';
import Icon from '../components/Icon.jsx';
import { playChime } from './Sound.jsx';
const heroImages=[{name:"holiday-beauty-box-scene",alt:"홀리데이 뷰티 박스와 골든시트러스 제품 컬렉션"},{name:"holiday-golden-duo-scene",alt:"골든시트러스 홀리데이 듀오"},{name:"holiday-festive-ritual-scene",alt:"홀리데이 바디케어 기프트 세트"}];
const stars=Array.from({length:26},(_,i)=>({left:`${4+(i*29)%91}%`,top:`${3+(i*37)%88}%`,width:`${1+(i%3)}px`,height:`${1+(i%3)}px`,'--delay':`${(i%11)*.61}s`,'--duration':`${4+(i%5)}s`}));
export default function HolidayHero({sound}) {
  const scene=useRef(null);const pointer=useRef(null);const frame=useRef(0);const last=useRef({x:0,y:0});
  const [slide,setSlide]=useState(0);
  useEffect(()=>warmWhenIdle(heroImages.slice(1).map(x=>x.name)),[]);
  const [tilt,setTilt]=useState(false);const [tiltMessage,setTiltMessage]=useState('');
  function move(x,y){last.current={x,y};if(frame.current)return;frame.current=requestAnimationFrame(()=>{frame.current=0;const node=scene.current;if(!node)return;node.style.setProperty('--px',last.current.x.toFixed(3));node.style.setProperty('--py',last.current.y.toFixed(3));});}
  function onMove(e){if(e.pointerType==='touch'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();move(Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/(r.width/2))),Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/(r.height/2))));if(pointer.current){pointer.current.style.left=`${e.clientX-r.left}px`;pointer.current.style.top=`${e.clientY-r.top}px`;}}
  useEffect(()=>()=>cancelAnimationFrame(frame.current),[]);
  useEffect(()=>{const node=scene.current;if(!node)return;if(typeof IntersectionObserver==='undefined'){node.dataset.visible='true';return;}const observer=new IntersectionObserver(([entry])=>{node.dataset.visible=String(entry.isIntersecting);},{threshold:.05});observer.observe(node);return()=>observer.disconnect();},[]);
  useEffect(()=>{if(!tilt)return;const handler=e=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||e.gamma===null||e.beta===null)return;move(Math.max(-1,Math.min(1,(e.gamma||0)/25)),Math.max(-1,Math.min(1,((e.beta||0)-40)/35)));};window.addEventListener('deviceorientation',handler,{passive:true});return()=>{window.removeEventListener('deviceorientation',handler);move(0,0);};},[tilt]);
  async function enableTilt(){if(tilt){setTilt(false);setTiltMessage('');return;}if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){setTiltMessage('동작 줄이기 설정이 켜져 있습니다.');return;}try{if(!('DeviceOrientationEvent' in window))throw new Error();if(typeof DeviceOrientationEvent.requestPermission==='function'&&await DeviceOrientationEvent.requestPermission()!=='granted')throw new Error();setTilt(true);setTiltMessage('기기를 천천히 기울여 보세요.');}catch{setTiltMessage('이 기기에서는 기울기 효과를 사용할 수 없습니다.');}}
  return <section className="enchanted-hero" aria-label="홀리데이 부티크">
    <div className="wrap enchanted-grid">
      <div className="enchanted-copy"><div className="season-kicker"><Ornament size={16}/> THE ENCHANTED HOLIDAY BOUTIQUE</div><h1>Unwrap<br/><i>the magic.</i></h1><p className="hero-korean">마법 같은 선물의 순간</p><p className="hero-desc">반짝이는 연말, 향기로 기억될 순간.<br/>소중한 사람을 위한 홀리데이 부티크를 열어보세요.</p><div className="enchanted-actions"><Link to="/shop?category=holiday" className="button primary gold-shimmer gold-cta">홀리데이 컬렉션 <Icon name="right" size={18}/></Link><a href="#advent" className="gold-link" onClick={e=>{e.preventDefault();document.getElementById('advent')?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}>어드벤트 캘린더 열기 <span aria-hidden="true">↓</span></a></div><div className="enchanted-caption"><span>01</span><i/> THE ART OF GIVING</div></div>
      <div className="scene-area"><div className="holiday-scene" ref={scene} onPointerMove={onMove} onPointerLeave={()=>move(0,0)}>
        <div className="scene-frame" aria-hidden="true"/>
        <div className="scene-stars" aria-hidden="true">{stars.map((s,i)=><i key={i} style={s}/>)}</div>
        <div className="scene-photo"><img src={imagePath(heroImages[slide].name)} alt={heroImages[slide].alt} width="547" height="547" fetchPriority="high" decoding="async"/></div>
        <svg className="scene-engraving" aria-hidden="true" viewBox="0 0 560 625" fill="none" stroke="currentColor" strokeWidth=".85" preserveAspectRatio="none"><path d="M48 542V240a232 232 0 0 1 464 0v302M61 542V240a219 219 0 0 1 438 0v302M30 542h500M37 555h486M95 584h370M280 7v22M272 18h16"/><path d="M40 55h72M40 55v72M520 55h-72m72 0v72M40 524v-36m480 36v-36"/><path d="m82 89 3 12 12 3-12 3-3 12-3-12-12-3 12-3 3-12Zm396 0 3 12 12 3-12 3-3 12-3-12-12-3 12-3 3-12Z"/><path d="M118 586v-28h324v28M108 593h344"/><path d="m90 570 7 8-7 8-7-8Zm380 0 7 8-7 8-7-8Z"/></svg>
        <div className="scene-ornament scene-ornament-tree"><Ornament name="tree" size={49}/></div><div className="scene-ornament scene-ornament-left"><Ornament name="ornament" size={53}/></div><div className="scene-ornament scene-ornament-right"><Ornament name="star" size={42}/></div>
        <div className="scene-hotspots"><Link className="scene-hotspot scene-hotspot-gift" aria-label="홀리데이 뷰티 박스 상세 보기" to="/products/1" onPointerEnter={()=>playChime(sound)}><Ornament name="gift" size={23}/><span>OPEN</span></Link><Link className="scene-hotspot scene-hotspot-fragrance" aria-label="캔들 컬렉션 상세 보기" to="/products/15" onPointerEnter={()=>playChime(sound)}><Ornament name="candle" size={23}/><span>SCENT</span></Link></div>
        <svg className="scene-train" aria-hidden="true" viewBox="0 0 180 44" stroke="currentColor" fill="none" strokeWidth="1"><path d="M4 36h172M13 25h31V10H19v15m10-15V4h9v6M44 25h30V15H53v10M74 25h7m5 0h37v-13H86v13m37 0h7m5 0h35V12h-35v13M12 26l-5 7h166v-7"/><circle cx="23" cy="35" r="5"/><circle cx="58" cy="35" r="5"/><circle cx="95" cy="35" r="5"/><circle cx="116" cy="35" r="5"/><circle cx="143" cy="35" r="5"/><circle cx="163" cy="35" r="5"/><path d="M95 14v10m13-10v10m35-10v10m13-10v10"/></svg>
        <span className="scene-label">THE HOLIDAY WINDOW</span><div className="window-controls"><button type="button" aria-label="이전 배너" onPointerEnter={()=>warmImage(heroImages[(slide+2)%3].name)} onClick={()=>setSlide(v=>(v+2)%3)}><Icon name="left" size={15}/></button><span>{String(slide+1).padStart(2,'0')} / 03</span><button type="button" aria-label="다음 배너" onPointerEnter={()=>warmImage(heroImages[(slide+1)%3].name)} onClick={()=>setSlide(v=>(v+1)%3)}><Icon name="right" size={15}/></button></div><span ref={pointer} className="starlight-cursor" aria-hidden="true"><Ornament size={23}/></span>
      </div><div className="scene-meta"><span>THE ART OF EVERYDAY RITUALS</span><button type="button" className="tilt-toggle" aria-pressed={tilt} onClick={enableTilt}>{tilt?'기울기 효과 끄기':'기울기 효과 켜기'}</button></div><p className="tilt-status" role="status">{tiltMessage}</p></div>
    </div>
  </section>;
}
