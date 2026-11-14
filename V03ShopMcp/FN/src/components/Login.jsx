import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError('');
    try {
      const resp = await api.post(
        '/login',
        { username, password },
        { headers: { 'Content-Type': 'application/json' } }
      );
      console.log(resp.data);
      navigate('/');
    } catch (err) {
      console.error('로그인 실패:', err.response ? err.response.data : err);
      setError('아이디 또는 비밀번호를 확인해 주세요.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <h1 className="auth-panel__title">로그인</h1>
        <p className="auth-panel__lead">FORMA 계정으로 쇼핑을 이어가세요.</p>

        <div className="field">
          <label htmlFor="login-username">아이디</label>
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
          <label htmlFor="login-password">비밀번호</label>
          <input
            id="login-password"
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <button className="btn btn-primary btn-block" type="button" onClick={handleLogin}>
          로그인
        </button>

        <p className="auth-panel__actions">
          계정이 없으신가요? <Link to="/join">회원가입</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
