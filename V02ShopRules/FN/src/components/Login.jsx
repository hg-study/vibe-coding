import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // useEffect(() => {
  //     const validateToken = async () => {
  //         try {
  //             const resp = await axios.get("http://localhost:8080/validate", {withCredentials: true,});
  //             console.log("토큰검증 성공 : ", resp);
  //             navigate("/")
  //         } catch (error) {
  //             console.log("토큰검증실패..", error);
  //         }
  //     }
  //     validateToken();
  // }, [navigate])

  const handleLogin = async () => {
    try {
      // const resp = await axios.post(
      //     "http://localhost:8080/login",
      //     { username, password },
      //     { headers: { "Content-Type": "application/json" } , withCredentials: true },
      // );
      const resp = await api.post(
        '/login',
        { username, password },
        { headers: { 'Content-Type': 'application/json' } }
      );
      alert('로그인 성공:', resp.data);
      console.log(resp.data);
      navigate('/'); // 성공 시 / 경로로 이동
    } catch (error) {
      console.error('로그인 실패:', error.response ? error.response.data : error);
      alert('로그인 실패! 다시 시도해주세요.'); // 실패 시 메시지 표시
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <h1 className="auth-panel__title">로그인</h1>
        <p className="auth-panel__lead">FORMA 계정으로 쇼핑을 이어가세요.</p>

        <div className="field">
          <label htmlFor="login-username">USERNAME</label>
          <input
            id="login-username"
            type="text"
            name="username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="login-password">PASSWORD</label>
          <input
            id="login-password"
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn btn-primary btn-block" type="button" onClick={handleLogin}>
          LOGIN
        </button>

        <p className="auth-panel__actions">
          계정이 없으신가요? <Link to="/join">JOIN</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
