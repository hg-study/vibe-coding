import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosConfig';

// 보호 페이지 : api 인스턴스로 호출 → 요청 인터셉터가 /validate 선확인 후 전송
const User = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        // const resp = await axios.get("http://localhost:8080/user", {withCredentials: true}); // 쿠키의 JWT로 BN이 인증
        const resp = await api.get('/user'); // 쿠키의 JWT로 BN이 인증
        console.log(resp);
        setUserInfo(resp.data); // { username, role }
        setError(null);
      } catch (err) {
        console.error('User info fetch error:', err);
        setError('사용자 정보를 가져오는 데 실패했습니다.');
      }
    };
    fetchUserInfo();
  }, []);

  return (
    <div className="auth-page">
      <div className="account-panel">
        <h1 className="account-panel__title">계정</h1>

        {error && <p className="field-error">{error}</p>}

        {!error && !userInfo && <p className="auth-status">계정 정보를 불러오는 중…</p>}

        {userInfo && (
          <>
            <div className="account-row">
              <span className="account-row__label">Username</span>
              <span className="account-row__value">{userInfo.username}</span>
            </div>
            <div className="account-row">
              <span className="account-row__label">Role</span>
              <span className="account-row__value">{userInfo.role}</span>
            </div>
          </>
        )}

        <div className="account-actions">
          <Link className="btn btn-secondary" to="/">
            홈으로
          </Link>
          <Link className="btn btn-primary" to="/logout">
            로그아웃
          </Link>
        </div>
      </div>
    </div>
  );
};

export default User;
