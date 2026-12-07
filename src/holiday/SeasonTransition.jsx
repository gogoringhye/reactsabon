import { useEffect, useRef } from 'react';
export default function SeasonTransition(){
  const root=useRef(null);
  useEffect(()=>{if(!root.current||typeof IntersectionObserver==='undefined'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.disconnect();}},{threshold:.25});observer.observe(root.current);return()=>observer.disconnect();},[]);
  return <div ref={root} className="season-transition" aria-hidden="true"><div className="wrap transition-inner"><span>THE ART OF GIVING</span><div className="salt-crystals">{Array.from({length:13},(_,i)=><i key={i} style={{'--n':i,'--size':`${5+(i*7)%13}px`,'--shift':`${(i-6)*16}px`}}/>)}</div><span>SEVEN DAYS OF WONDER</span></div></div>;
}
