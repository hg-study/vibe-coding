import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// 관리자 전용 라우트 가드
// AuthContext의 role에 ROLE_ADMIN이 포함되어 있는지 확인한다.
// - 비로그인 -> /login
// - 로그인했지만 관리자가 아님 -> /access-denied
const AdminRoute = ({ children }) => {
  const { status, user } = useAuth();

  if (status === "loading") {
    return <div className="empty-state"><p>권한을 확인하는 중...</p></div>;
  }
  if (status === "anonymous") {
    return <Navigate to="/login" replace />;
  }
  const isAdmin = (user?.role ?? "").split(",").includes("ROLE_ADMIN");
  if (!isAdmin) {
    return <Navigate to="/access-denied" replace />;
  }
  return children;
};

export default AdminRoute;
