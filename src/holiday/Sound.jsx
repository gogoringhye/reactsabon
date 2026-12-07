import { useEffect, useRef, useState } from 'react';
import Ornament from './Ornament.jsx';
const audioPath=(file)=>`${import.meta.env?.BASE_URL ?? '/'}audio/${file}`;
export default function Sound({enabled,onChange}) {
  const audio=useRef(null);
  const [status,setStatus]=useState('');
  useEffect(()=>()=>{audio.current?.pause();},[]);
  async function toggle(){
    if(enabled){audio.current?.pause();chime?.pause();onChange(false);setStatus('');return;}
    if(!audio.current){audio.current=new Audio(audioPath('holiday-room.mp3'));audio.current.loop=true;audio.current.volume=.32;}
    try{await audio.current.play();onChange(true);setStatus('');}catch{onChange(false);setStatus('사운드를 재생할 수 없습니다.');}
  }
  return <><button type="button" className="icon-button sound-toggle" aria-pressed={enabled} aria-label={enabled?'홀리데이 사운드 끄기':'홀리데이 사운드 켜기'} onClick={toggle}><Ornament name={enabled?'sound':'mute'} size={21}/><span className="sound-label">{enabled?'ON':'OFF'}</span></button><span className="sr-only" role="status">{status}</span></>;
}
let chime;
export function playChime(enabled){
  if(!enabled)return;
  try{if(!chime){chime=new Audio(audioPath('chime.mp3'));chime.volume=.23;}if(!chime.paused)return;chime.currentTime=0;chime.play().catch(()=>{});}catch{}
}
