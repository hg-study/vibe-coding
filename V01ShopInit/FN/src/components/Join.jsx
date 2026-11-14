import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import api from "../api/axiosConfig"

const Join = () => {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const navigate = useNavigate()

    const handleJoin = () => {
        api.post('/join',
            { username, password },
            { headers: { 'Content-Type': 'application/json' } })
            .then(resp => {
                console.log(resp)
                navigate("/login")
            })
            .catch(err => {
                console.log(err)
                setError("회원가입에 실패했습니다. 다시 시도해주세요.")
            });
    }

    return (
        <div className="auth-wrap">
            <div className="auth-card">
                <span className="wordmark">MOSS</span>
                <p className="auth-lede">환영합니다, 계정을 만들어주세요.</p>
                {error && <p className="form-error">{error}</p>}
                <form onSubmit={(e) => { e.preventDefault(); handleJoin(); }}>
                    <div className="field-group">
                        <label htmlFor="join-username">아이디</label>
                        <input
                            id="join-username"
                            type="text"
                            name="username"
                            placeholder="사용하실 아이디를 입력하세요"
                            onChange={e => setUsername(e.target.value)}
                        />
                    </div>
                    <div className="field-group">
                        <label htmlFor="join-password">비밀번호</label>
                        <input
                            id="join-password"
                            type="password"
                            name="password"
                            placeholder="8자 이상 입력하세요"
                            onChange={e => setPassword(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn-primary">회원가입</button>
                </form>
                <div className="auth-divider">또는</div>
                <p className="auth-foot">이미 계정이 있으신가요? <Link className="link-quiet" to="/login">로그인</Link></p>
            </div>
        </div>
    )
}

export default Join;
