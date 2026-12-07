import { useRef, useState, useEffect } from 'react';
import HolidayDialog from './Dialog.jsx';
import Ornament from './Ornament.jsx';
import { introKey } from './data.js';
const dust=Array.from({length:22},(_,i)=>({left:`${17+(i*37)%66}%`,top:`${15+(i*43)%70}%`,'--dx':`${(i%2?1:-1)*(90+(i*17)%210)}px`,'--dy':`${-100+(i*29)%200}px`,'--delay':`${(i%6)*18}ms`}));
export default function Intro() {
  const [visible,setVisible]=useState(()=>{try{return sessionStorage.getItem(introKey)!=='1'}catch{return true}});
  const [opening,setOpening]=useState(false);
  const start=useRef(null); const timer=useRef(null); const opened=useRef(false);
  function finish(){clearTimeout(timer.current);try{sessionStorage.setItem(introKey,'1')}catch{} setVisible(false);}
  function unwrap(){if(opened.current)return; opened.current=true;setOpening(true);if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)finish();else timer.current=window.setTimeout(finish,650);}
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  if(!visible)return null;
  return <HolidayDialog className={`unwrap-dialog${opening?' is-unwrapping':''}`} title="홀리데이 선물 열기" onClose={finish} closeLabel="인트로 건너뛰기">
    <div className="unwrap-frame" aria-hidden="true"><span>✧</span><span>✧</span><span>✧</span><span>✧</span></div>
    <div className="unwrap-ribbon horizontal" aria-hidden="true"/><div className="unwrap-ribbon vertical" aria-hidden="true"/>
    <div className="unwrap-brand">S A B O N</div>
    <div className="unwrap-heading"><span>THE ENCHANTED HOLIDAY BOUTIQUE</span><h2>Unwrap<br/><i>the magic.</i></h2></div>
    <button className="ribbon-knot" type="button" aria-label="리본 풀기" onClick={unwrap} onPointerDown={e=>{start.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId);}} onPointerMove={e=>{if(start.current&&Math.hypot(e.clientX-start.current.x,e.clientY-start.current.y)>30){start.current=null;unwrap();}}} onPointerUp={()=>{start.current=null}} onPointerCancel={()=>{start.current=null}}>
      <svg viewBox="0 0 250 158" aria-hidden="true"><path d="M119 71C85 18 35 7 20 40S52 111 119 82M131 71c34-53 84-64 99-31s-32 71-99 42" fill="#B99557" stroke="#F1D9A8" strokeWidth="2"/><path d="M119 80C91 46 53 30 33 38c-11 24 26 43 86 42m12 0c28-34 66-50 86-42 11 24-26 43-86 42" fill="#6B4C27" stroke="#D8B878"/><path d="M116 82 65 146l39-18 8 25 18-64m4-7 51 64-39-18-8 25-18-64" fill="#D8B878" stroke="#F1D9A8" strokeWidth="1.5"/><rect x="110" y="66" width="30" height="28" rx="4" fill="#E2C68E" stroke="#F1D9A8" strokeWidth="2"/></svg>
      <span className="sr-only">클릭하거나 드래그 또는 스와이프</span>
    </button>
    <div className="unwrap-instruction"><Ornament size={16}/><strong>리본을 풀어 선물을 열어보세요.</strong><span>클릭 또는 옆으로 밀기</span></div>
    <button type="button" className="unwrap-skip" onClick={finish}>건너뛰기 <span aria-hidden="true">→</span></button>
    {opening&&<div aria-hidden="true" className="unwrap-dust">{dust.map((s,i)=><i key={i} style={s}/>)}</div>}
  </HolidayDialog>;
}
