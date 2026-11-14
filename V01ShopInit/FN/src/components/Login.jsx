import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axiosConfig"
import { useAuth } from "../context/AuthContext";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const { refresh } = useAuth();

    const handleLogin = async () => {
        try {
            const resp = await api.post("/login",
                { username, password },
                { headers: { "Content-Type": "application/json" }},
            );
            console.log(resp.data);
            await refresh(); // Navbar 등 전역 로그인 상태 갱신
            navigate("/"); // 성공 시 / 경로로 이동
        } catch (error) {
            console.error("로그인 실패:", error.response ? error.response.data : error);
            setError("로그인에 실패했습니다. 아이디와 비밀번호를 확인해주세요.");
        }
    }

    return (
        <div className="auth-wrap">
            <div className="auth-card">
                <span className="wordmark">MOSS</span>
                <p className="auth-lede">다시 만나 반갑습니다.</p>
                {error && <p className="form-error">{error}</p>}
                <form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
                    <div className="field-group">
                        <label htmlFor="login-username">아이디</label>
                        <input
                            id="login-username"
                            type="text"
                            placeholder="아이디를 입력하세요"
                            autoComplete="username"
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="field-group">
                        <label htmlFor="login-password">비밀번호</label>
                        <input
                            id="login-password"
                            type="password"
                            placeholder="8자 이상 입력하세요"
                            autoComplete="current-password"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn-primary">로그인</button>
                </form>
                <div className="auth-divider">또는</div>
                <p className="auth-foot">아직 회원이 아니신가요? <Link className="link-quiet" to="/join">회원가입</Link></p>
            </div>
        </div>
    );
};

export default Login;
