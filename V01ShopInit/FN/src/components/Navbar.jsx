import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { count } = useCart();
  const { status, user } = useAuth();
  const isAdmin = status === "authenticated" && (user?.role ?? "").split(",").includes("ROLE_ADMIN");

  return (
    <header className="sitenav">
      <Link to="/" className="wordmark">MOSS</Link>
      <nav className="navlinks">
        <NavLink to="/products">신상</NavLink>
        <NavLink to="/products">우먼즈</NavLink>
        <NavLink to="/products">맨즈</NavLink>
        <NavLink to="/products">오브제</NavLink>
        <NavLink to="/products">아카이브</NavLink>
        {isAdmin && <NavLink to="/admin/products">관리자</NavLink>}
      </nav>
      <div className="navicons">
        {status === "authenticated" ? (
          <>
            <span className="kicker" style={{ margin: 0 }}>{user.username}님</span>
            <Link to="/logout" className="icon-btn" aria-label="로그아웃">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M15 17l5-5-5-5M20 12H9M12 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h7" />
              </svg>
            </Link>
          </>
        ) : (
          <Link to="/login" className="icon-btn" aria-label="로그인">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
            </svg>
          </Link>
        )}
        <Link to="/cart" className="icon-btn" aria-label={`장바구니, 상품 ${count}개`}>
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 8h12l-1 12H7L6 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          {count > 0 && <span className="badge">{count}</span>}
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
