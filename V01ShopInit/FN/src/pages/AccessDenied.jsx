import { Link } from "react-router-dom";

const AccessDenied = () => (
  <div className="denied-wrap">
    <div className="denied-mark">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 8l8 8M16 8l-8 8" />
      </svg>
    </div>
    <h1>접근 권한이 없습니다</h1>
    <p>이 페이지는 관리자(ROLE_ADMIN) 계정만 이용할 수 있어요.</p>
    <Link to="/" className="btn-primary" style={{ display: "inline-block" }}>홈으로 돌아가기</Link>
  </div>
);

export default AccessDenied;
