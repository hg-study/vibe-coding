import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosConfig';

const Join = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleJoin = () => {
    // axios.post('http://localhost:8080/join',
    api
      .post('/join', { username, password }, { headers: { 'Content-Type': 'application/json' } })
      .then((resp) => console.log(resp))
      .catch((err) => console.log(err));
  };

  return (
    <div className="auth-page">
      <div className="auth-panel">
        <h1 className="auth-panel__title">회원가입</h1>
        <p className="auth-panel__lead">FORMA 멤버가 되어 셀렉션을 받아보세요.</p>

        <div className="field">
          <label htmlFor="join-username">USERNAME</label>
          <input
            id="join-username"
            type="text"
            name="username"
            autoComplete="username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
            }}
          />
        </div>

        <div className="field">
          <label htmlFor="join-password">PASSWORD</label>
          <input
            id="join-password"
            type="password"
            name="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </div>

        <button className="btn btn-primary btn-block" type="button" onClick={handleJoin}>
          JOIN
        </button>

        <p className="auth-panel__actions">
          이미 계정이 있으신가요? <Link to="/login">LOGIN</Link>
        </p>
      </div>
    </div>
  );
};

export default Join;
