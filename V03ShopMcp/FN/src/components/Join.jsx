import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosConfig';

const Join = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [message, setMessage] = useState('');

  const handleJoin = () => {
    if (!agree) {
      setMessage('이용약관에 동의해 주세요.');
      return;
    }
    setMessage('');
    api
      .post('/join', { username, password }, { headers: { 'Content-Type': 'application/json' } })
      .then((resp) => {
        console.log(resp);
        setMessage('가입 요청이 전송되었습니다.');
      })
      .catch((err) => {
        console.log(err);
        setMessage('가입에 실패했습니다. 다시 시도해 주세요.');
      });
  };

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <h1 className="auth-panel__title">회원가입</h1>
        <p className="auth-panel__lead">FORMA 멤버가 되어 셀렉션을 받아보세요.</p>

        <div className="field">
          <label htmlFor="join-username">아이디</label>
          <input
            id="join-username"
            type="text"
            name="username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="join-password">비밀번호</label>
          <input
            id="join-password"
            type="password"
            name="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span className="hint">8자 이상 권장</span>
        </div>

        <label className="check">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          이용약관 및 개인정보 처리에 동의합니다 (필수)
        </label>

        {message && (
          <div className={`alert ${message.includes('실패') || message.includes('동의') ? 'alert-danger' : 'alert-success'}`}>
            {message}
          </div>
        )}

        <button className="btn btn-primary btn-block" type="button" onClick={handleJoin}>
          가입하기
        </button>

        <p className="auth-panel__actions">
          이미 계정이 있으신가요? <Link to="/login">로그인</Link>
        </p>
      </div>
    </div>
  );
};

export default Join;
