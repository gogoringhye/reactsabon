import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>
          <Link className="footer-brand" to="/">SABON<span>THE ART OF EVERYDAY RITUALS</span></Link>
          <p>배쓰 & 바디 · 핸드 케어 · 프래그런스</p>
        </div>
        <div>
          <h3>EXPLORE</h3>
          <Link to="/shop?category=holiday">Holiday collection</Link>
          <Link to="/shop">Shop all</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/cart">Shopping bag</Link>
          <Link to="/gift-studio">Gift studio</Link>
        </div>
        <div>
          <h3>COLLECTIONS</h3>
          <Link to="/shop?category=body">Bath &amp; body</Link>
          <Link to="/shop?category=hand">Hand care</Link>
          <Link to="/shop?category=fragrance">Home &amp; fragrance</Link>
          <Link to="/shop?category=gift">Gifts</Link>
        </div>
      </div>
      <div className="wrap footer-bottom">비공식 포트폴리오 · 상품 정보 및 가격은 실제 판매 정보와 다를 수 있으며 주문과 결제는 지원하지 않습니다.</div>
    </footer>
  );
}
