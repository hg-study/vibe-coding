import { useState, useEffect } from "react";
import api from "../api/axiosConfig"
// 보호 페이지 : api 인스턴스로 호출 → 요청 인터셉터가 /validate 선확인 후 전송
const User = () => {
    const [userInfo, setUserInfo] = useState(null);
    const [error, setError] = useState(null);
    useEffect(() => {
        const fetchUserInfo = async () => {
            try {
                const resp = await api.get("/user"); // 쿠키의 JWT로 BN이 인증
                console.log(resp)
                setUserInfo(resp.data);               // { username, role }
                setError(null);
            } catch (err) {
                console.error("User info fetch error:", err);
                setError("사용자 정보를 가져오는 데 실패했습니다.");
            }
        };
        fetchUserInfo();
    }, []);

    return (
        <div className="auth-wrap">
            <div className="card" style={{ width: "100%", maxWidth: 380 }}>
                <p className="kicker">마이페이지</p>
                {error && <p className="form-error">{error}</p>}
                {userInfo && (
                    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        <div className="sum-row"><span>아이디</span><span style={{ color: "var(--ink)" }}>{userInfo.username}</span></div>
                        <div className="sum-row"><span>권한</span><span style={{ color: "var(--ink)" }}>{userInfo.role}</span></div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default User;
