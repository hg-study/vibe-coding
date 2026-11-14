import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig"
import { useAuth } from "../context/AuthContext";

// 로그아웃 확인 후 BN /logout 호출 → BN이 Redis RT 삭제 + 쿠키 제거 → /login 이동
const Logout = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const { clear } = useAuth();

    const handleLogout = async () => {
        setLoading(true);
        try {
            await api.post("/logout");
        } catch (error) {
            console.error("로그아웃 실패:", error);
        } finally {
            clear(); // Navbar 등 전역 로그인 상태 갱신
            navigate("/login"); // 성공/실패 무관하게 로그인으로
        }
    };

    return (
        <div className="modal-scrim">
            <div className="modal-card">
                <h2>로그아웃 하시겠어요?</h2>
                <p>다음에 다시 로그인하면 장바구니에 담긴 상품이 그대로 남아있어요.</p>
                <div className="modal-actions">
                    <button className="btn-ghost" onClick={() => navigate(-1)}>취소</button>
                    <button className="btn-primary" onClick={handleLogout} disabled={loading}>
                        {loading ? "처리중..." : "로그아웃"}
                    </button>
                </div>
            </div>
        </div>
    );
};
export default Logout;
