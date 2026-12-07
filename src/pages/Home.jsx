import { useState, useEffect } from 'react';
import { warmImage, warmWhenIdle } from '../lib/images.js';
import { Link } from 'react-router';
import { imagePath, products } from '../data/products.js';
import ProductGrid from '../components/ProductGrid.jsx';
import Icon from '../components/Icon.jsx';
const slides = [
  { image:'holiday-beauty-box-scene', alt:'홀리데이 뷰티 박스와 바디케어 기프트', eyebrow:'THE HOLIDAY COLLECTION', title:['Holiday','Collection.'], description:'한정판 바디케어와 기프트 세트.\n소중한 사람을 위한 선물을 만나보세요.', to:'/shop?category=holiday', cta:'홀리데이 컬렉션' },
  { image:'holiday-golden-duo-scene', alt:'골든시트러스 샤워오일과 바디로션 세트', eyebrow:'BATH & BODY', title:['Golden','Citrus.'], description:'골든시트러스의 향기를 담은 샤워오일과 바디로션.', to:'/shop?category=body', cta:'바디케어 만나보기' },
  { image:'holiday-festive-ritual-scene', alt:'홀리데이 바디케어 선물 세트', eyebrow:'GIFT COLLECTION', title:['Gifts to','remember.'], description:'마음을 전하기 좋은 바디케어 기프트 세트.', to:'/shop?category=gift', cta:'기프트 컬렉션' },
];
const edits = [ {image:'body-care-ritual',eyebrow:'01 / BATH & BODY',title:'Bath & body',desc:'샤워오일, 바디스크럽, 바디로션',to:'/shop?category=body'}, {image:'perfume-rose-scene',eyebrow:'02 / FRAGRANCE',title:'Home & fragrance',desc:'퍼퓸, 디퓨저와 캔들',to:'/shop?category=fragrance'}, {image:'holiday-golden-duo-scene',eyebrow:'03 / GIFTS',title:'Gifts',desc:'소중한 사람을 위한 기프트 세트',to:'/shop?category=gift'} ];
export default function Home(props) {
  const [slide,setSlide] = useState(0);
  const hero=slides[slide];
  useEffect(() => warmWhenIdle(slides.slice(1).map(item => item.image)), []);
  const move = (delta) => setSlide(prev => (prev+delta+slides.length)%slides.length);
  return <>
    <section className="hero" aria-label="홀리데이 컬렉션 배너">
      <div className="hero-inner wrap"><div className="hero-content"><div className="hero-kicker">{hero.eyebrow}</div><h1>{hero.title[0]}<br/>{hero.title[1]}</h1><p>{hero.description}</p><Link className="button primary hero-button" to={hero.to}>{hero.cta}<Icon name="right" size={18}/></Link></div><div className="hero-visual"><img key={hero.image} src={imagePath(hero.image)} alt={hero.alt} width="547" height="547" fetchPriority="high" decoding="async"/></div></div>
      <div className="hero-controls wrap"><span className="slide-number">0{slide+1} <span>/</span> 0{slides.length}</span><div className="slide-dots">{slides.map((s,i)=><button type="button" key={s.image} className={slide===i?'current':''} aria-label={`배너 ${i+1} 보기`} aria-pressed={slide===i} onClick={()=>setSlide(i)}/>)}</div><div className="slide-arrows"><button onPointerEnter={()=>warmImage(slides[(slide+slides.length-1)%slides.length].image)} aria-label="이전 배너" onClick={()=>move(-1)}><Icon name="left" size={18}/></button><button onPointerEnter={()=>warmImage(slides[(slide+1)%slides.length].image)} aria-label="다음 배너" onClick={()=>move(1)}><Icon name="right" size={18}/></button></div></div>
    </section>
    <div className="intro-strip wrap"><span>THE ART OF EVERYDAY RITUALS</span><span>일상에서 만나는 향기와 바디케어</span></div>
    <section className="wrap section holiday-section"><div className="section-heading"><div><p className="eyebrow">LIMITED COLLECTION</p><h2>The Holiday Edit<span>.</span></h2><p>홀리데이 컬렉션에서 선보이는 바디케어와 기프트 세트.</p></div><Link to="/shop?category=holiday" className="text-link">컬렉션 전체 보기 <Icon name="right" size={18}/></Link></div><ProductGrid items={products.slice(0,4)} {...props}/></section>
    <section className="editorial wrap section"><div className="editorial-picture"><img src={imagePath('body-care-banner')} alt="바디스크럽을 사용하는 모습" width="1728" height="533" loading="lazy" decoding="async"/></div><div className="editorial-text"><p className="eyebrow">BATH &amp; BODY</p><h2>Your daily<br/>ritual.</h2><p>샤워오일, 바디스크럽, 바디로션으로 이어지는 사봉의 바디케어 리츄얼.</p><Link className="text-link" to="/shop?category=body">바디케어 살펴보기 <Icon name="right" size={18}/></Link></div></section>
    <section className="wrap section"><div className="section-heading"><div><p className="eyebrow">THE COLLECTIONS</p><h2>Explore by category</h2></div></div><div className="edit-grid">{edits.map(e=><Link key={e.title} to={e.to} className="edit-card"><div className="edit-image"><img loading="lazy" decoding="async" src={imagePath(e.image)} alt={e.desc}/></div><div className="edit-copy"><p className="eyebrow">{e.eyebrow}</p><div className="edit-title"><h3>{e.title}</h3><Icon name="right"/></div><p>{e.desc}</p></div></Link>)}</div></section>
    <section className="wrap section last-section"><div className="section-heading"><div><p className="eyebrow">EVERYDAY FAVOURITES</p><h2>Timeless essentials<span>.</span></h2><p>일상의 바디케어와 프래그런스.</p></div><Link className="text-link" to="/shop">모든 상품 보기 <Icon name="right" size={18}/></Link></div><ProductGrid items={products.slice(8,12)} {...props}/></section>
  </>;
}
