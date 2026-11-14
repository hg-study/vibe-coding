import { Link } from 'react-router-dom';

const SiteFooter = ({ note }) => {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <Link className="logo" to="/">
            FORMA
          </Link>
          <p>{note || '라이프스타일 셀렉트숍 · 무료배송 · 30일 교환'}</p>
          <p className="footer-auth">
            <Link to="/login">로그인</Link>
            <span aria-hidden="true"> · </span>
            <Link to="/join">가입</Link>
            <span aria-hidden="true"> · </span>
            <Link to="/user">계정</Link>
            <span aria-hidden="true"> · </span>
            <Link to="/logout">로그아웃</Link>
          </p>
        </div>
        <p>고객센터 09:00–18:00 · help@forma.shop</p>
      </div>
    </footer>
  );
};

export default SiteFooter;
