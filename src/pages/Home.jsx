import { Link } from 'react-router';
import { imagePath, products } from '../data/products.js';
import ProductGrid from '../components/ProductGrid.jsx';
import Icon from '../components/Icon.jsx';
import Intro from '../holiday/Intro.jsx';
import HolidayHero from '../holiday/Hero.jsx';
import Advent from '../holiday/Advent.jsx';
import GiftFinder from '../holiday/GiftFinder.jsx';
import SeasonTransition from '../holiday/SeasonTransition.jsx';
const edits = [ {image:'body-care-ritual',eyebrow:'01 / BATH & BODY',title:'Bath & body',desc:'샤워오일, 바디스크럽, 바디로션',to:'/shop?category=body'}, {image:'perfume-rose-scene',eyebrow:'02 / FRAGRANCE',title:'Home & fragrance',desc:'퍼퓸, 디퓨저와 캔들',to:'/shop?category=fragrance'}, {image:'holiday-golden-duo-scene',eyebrow:'03 / GIFTS',title:'Gifts',desc:'소중한 사람을 위한 기프트 세트',to:'/shop?category=gift'} ];
export default function Home({sound,...props}) {
  return <>
    <Intro/>
    <HolidayHero sound={sound}/>
    <div className="intro-strip wrap"><span>THE ART OF EVERYDAY RITUALS</span><span>일상에서 만나는 향기와 바디케어</span></div>
    <section className="wrap section holiday-section"><div className="section-heading"><div><p className="eyebrow">LIMITED COLLECTION</p><h2>The Holiday Edit<span>.</span></h2><p>홀리데이 컬렉션에서 선보이는 바디케어와 기프트 세트.</p></div><Link to="/shop?category=holiday" className="text-link">컬렉션 전체 보기 <Icon name="right" size={18}/></Link></div><ProductGrid items={products.slice(0,4)} {...props}/></section>
    <SeasonTransition/>
    <Advent sound={sound} onAdd={props.onAdd}/>
    <GiftFinder {...props}/>
    <section className="wrap gift-studio-feature"><div className="studio-feature-photo"><img src={imagePath('holiday-golden-duo-scene')} alt="홀리데이 기프트 패키지와 골든시트러스 제품" width="547" height="547" loading="lazy" decoding="async"/></div><div className="studio-feature-copy"><p className="season-kicker">THE GIFT ATELIER</p><h2>Make it<br/><i>your own.</i></h2><p>포장 컬러부터 리본, 마음을 담은 메시지까지. 당신만의 홀리데이 선물을 완성해 보세요.</p><Link className="button primary gold-cta gold-shimmer" to="/gift-studio">나만의 선물 만들기 <Icon name="right" size={18}/></Link></div></section>
    <section className="editorial wrap section ritual-feature"><div className="editorial-picture"><img src={imagePath('body-care-banner')} alt="바디스크럽을 사용하는 모습" width="1728" height="533" loading="lazy" decoding="async"/></div><div className="editorial-text"><p className="eyebrow">BATH &amp; BODY</p><h2>Your daily<br/>ritual.</h2><p>샤워오일, 바디스크럽, 바디로션으로 이어지는 사봉의 바디케어 리츄얼.</p><Link className="text-link" to="/shop?category=body">바디케어 살펴보기 <Icon name="right" size={18}/></Link></div></section>
    <section className="wrap section"><div className="section-heading"><div><p className="eyebrow">THE COLLECTIONS</p><h2>Explore by category</h2></div></div><div className="edit-grid">{edits.map(e=><Link key={e.title} to={e.to} className="edit-card"><div className="edit-image"><img loading="lazy" decoding="async" src={imagePath(e.image)} alt={e.desc}/></div><div className="edit-copy"><p className="eyebrow">{e.eyebrow}</p><div className="edit-title"><h3>{e.title}</h3><Icon name="right"/></div><p>{e.desc}</p></div></Link>)}</div></section>
    <section className="wrap section last-section"><div className="section-heading"><div><p className="eyebrow">EVERYDAY FAVOURITES</p><h2>Timeless essentials<span>.</span></h2><p>일상의 바디케어와 프래그런스.</p></div><Link className="text-link" to="/shop">모든 상품 보기 <Icon name="right" size={18}/></Link></div><ProductGrid items={products.slice(8,12)} {...props}/></section>
  </>;
}
