import { useState, useEffect } from 'react';
import { warmImage, warmWhenIdle } from '../lib/images.js';
import { Link } from 'react-router';
import { imagePath, products } from '../data/products.js';
import ProductGrid from '../components/ProductGrid.jsx';
import Icon from '../components/Icon.jsx';
const slides = [
  { image:'holiday-beauty-box-scene', alt:'홀리데이 뷰티 박스와 바디케어 기프트', eyebrow:'LIMITED EDITION  /  HOLIDAY COLLECTION', title:['A season of','wonder.'], description:'찬란하게 빛나는 순간, 향기로 전하는 마음.\n홀리데이 컬렉션에서 특별한 선물을 만나보세요.', to:'/shop?category=holiday', cta:'홀리데이 컬렉션' },
  { image:'holiday-golden-duo-scene', alt:'골든시트러스 샤워오일과 바디로션 세트', eyebrow:'THE GOLDEN CITRUS EDIT', title:['A golden','moment.'], description:'기분 좋은 향기와 함께하는 나만의 바디 리츄얼.', to:'/shop?category=body', cta:'바디케어 만나보기' },
  { image:'holiday-festive-ritual-scene', alt:'홀리데이 바디케어 선물 세트', eyebrow:'THE ART OF GIFTING', title:['Give a little','magic.'], description:'소중한 사람에게 전하는 향기로운 선물.', to:'/shop?category=gift', cta:'기프트 컬렉션' },
];
const edits = [ {image:'body-care-ritual',eyebrow:'01 / BATH & BODY',title:'Your daily ritual',desc:'일상에 더하는 부드러운 바디케어',to:'/shop?category=body'}, {image:'perfume-rose-scene',eyebrow:'02 / FRAGRANCE',title:'A scent to remember',desc:'오래 기억하고 싶은 향기',to:'/shop?category=fragrance'}, {image:'holiday-golden-duo-scene',eyebrow:'03 / GIFTS',title:'Wrapped with love',desc:'마음을 전하는 선물 셀렉션',to:'/shop?category=gift'} ];
export default function Home(props) {
  const [slide,setSlide] = useState(0);
  const hero=slides[slide];
  useEffect(() => warmWhenIdle(slides.slice(1).map(item => item.image)), []);
  const move = (delta) => setSlide(prev => (prev+delta+slides.length)%slides.length);
  return <>
    <section className="hero" aria-label="홀리데이 컬렉션 배너">
      <div className="hero-inner wrap"><div className="hero-content"><div className="hero-kicker"><span className="star">✧</span> {hero.eyebrow}</div><h1>{hero.title[0]}<br/><em>{hero.title[1]}</em></h1><p>{hero.description}</p><Link className="button hero-button" to={hero.to}>{hero.cta}<Icon name="right" size={18}/></Link></div><div className="hero-visual"><img key={hero.image} src={imagePath(hero.image)} alt={hero.alt} width="547" height="547" fetchPriority="high" decoding="async"/><div className="hero-frame"/><span className="hero-image-caption">THE HOLIDAY EDIT</span></div></div>
      <div className="hero-controls wrap"><span className="slide-number">0{slide+1} <span>/</span> 0{slides.length}</span><div className="slide-dots">{slides.map((s,i)=><button type="button" key={s.image} className={slide===i?'current':''} aria-label={`배너 ${i+1} 보기`} aria-pressed={slide===i} onClick={()=>setSlide(i)}/>)}</div><div className="slide-arrows"><button onPointerEnter={()=>warmImage(slides[(slide+slides.length-1)%slides.length].image)} aria-label="이전 배너" onClick={()=>move(-1)}><Icon name="left" size={18}/></button><button onPointerEnter={()=>warmImage(slides[(slide+1)%slides.length].image)} aria-label="다음 배너" onClick={()=>move(1)}><Icon name="right" size={18}/></button></div></div>
    </section>
    <section className="intro-strip"><span>✧</span> <span>THE SEASON OF GIVING</span><span className="strip-line"/> <span>당신의 일상에 특별한 향기를.</span> <span>✧</span></section>
    <section className="wrap section holiday-section"><div className="section-heading"><div><p className="eyebrow">CURATED FOR THE FESTIVE SEASON</p><h2>The Holiday Edit<span>.</span></h2><p>한 해의 마지막을 더욱 특별하게 만들어 줄 홀리데이 셀렉션.</p></div><Link to="/shop?category=holiday" className="text-link">컬렉션 전체 보기 <Icon name="right" size={18}/></Link></div><ProductGrid items={products.slice(0,4)} {...props}/></section>
    <section className="editorial wrap section"><div className="editorial-picture"><img src={imagePath('body-care-banner')} alt="바디스크럽을 사용하는 모습" width="1728" height="533" loading="lazy" decoding="async"/></div><div className="editorial-text"><p className="eyebrow">THE BEAUTY OF SLOW LIVING</p><h2>Make time<br/>for <em>yourself.</em></h2><p>바쁜 일상 속 나를 돌보는 시간.<br/>샤워와 보습, 향기로 완성하는 나만의 리츄얼을 만나보세요.</p><Link className="text-link" to="/shop?category=body">바디케어 살펴보기 <Icon name="right" size={18}/></Link></div></section>
    <section className="wrap section"><div className="section-heading"><div><p className="eyebrow">DISCOVER THE COLLECTIONS</p><h2>Find your ritual<span>.</span></h2></div></div><div className="edit-grid">{edits.map(e=><Link key={e.title} to={e.to} className="edit-card"><div className="edit-image"><img loading="lazy" decoding="async" src={imagePath(e.image)} alt={e.desc}/></div><p className="eyebrow">{e.eyebrow}</p><div className="edit-title"><h3>{e.title}</h3><Icon name="right"/></div><p>{e.desc}</p></Link>)}</div></section>
    <section className="wrap section last-section"><div className="section-heading"><div><p className="eyebrow">EVERYDAY FAVOURITES</p><h2>Timeless essentials<span>.</span></h2><p>매일 곁에 두고 싶은 시그니처 아이템.</p></div><Link className="text-link" to="/shop">모든 상품 보기 <Icon name="right" size={18}/></Link></div><ProductGrid items={products.slice(8,12)} {...props}/></section>
  </>;
}
