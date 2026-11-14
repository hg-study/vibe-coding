import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';

const SiteHeader = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHero = pathname === '/';
  const isCheckout = pathname === '/checkout';
  const clothActive =
    pathname.startsWith('/products') || pathname === '/product';
  const [query, setQuery] = useState('');

  const onSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <header className={`site-header${isHero ? ' is-hero' : ' is-solid'}`}>
      <div className="site-header__inner">
        <Link className="logo" to="/">
          FORMA
        </Link>
        <nav className="nav" aria-label="주 메뉴">
          <NavLink to="/product">신상품</NavLink>
          <NavLink
            to="/product"
            className={() => (clothActive ? 'is-active' : undefined)}
          >
            의류
          </NavLink>
          <NavLink to="/product">가방</NavLink>
          <NavLink to="/product">슈즈</NavLink>
          <NavLink to="/product">세일</NavLink>
        </nav>
        <div className="header-actions">
          <form className="search" role="search" onSubmit={onSearch}>
            <label className="visually-hidden" htmlFor="site-search">
              검색
            </label>
            <input
              id="site-search"
              type="search"
              name="q"
              placeholder="통합검색"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
          </form>
          <Link className="btn btn-text btn-header-ghost" to="/login">
            로그인
          </Link>
          <Link className="btn btn-outline btn-header" to="/join">
            회원가입
          </Link>
          {!isCheckout && (
            <Link className="icon-btn" to="/wishlist" aria-label="위시리스트">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M12 21s-7-4.4-9.5-8.2C.7 9.6 2.2 6 5.5 6c1.9 0 3.2 1.1 3.9 2.1C10.1 7.1 11.4 6 13.3 6c3.3 0 4.8 3.6 3 6.8C19 16.6 12 21 12 21z" />
              </svg>
            </Link>
          )}
          <Link className="icon-btn" to="/cart" aria-label="장바구니">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M6 7h15l-1.4 8.2a2 2 0 0 1-2 1.8H9a2 2 0 0 1-2-1.6L5 3H2" />
              <circle cx="10" cy="20" r="1.2" />
              <circle cx="18" cy="20" r="1.2" />
            </svg>
            <span className="cart-count">3</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;
