import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext(null);

// 로그인 상태를 앱 전역에서 공유 - Navbar가 로그인 여부를 표시하고,
// AdminRoute가 role을 확인하는 데 같은 상태를 재사용한다.
//
// [중요] 여기서는 axiosConfig의 `api` 인스턴스를 쓰지 않고 순수 axios로 직접 호출한다.
// `api` 인스턴스의 요청 인터셉터는 401을 받으면 즉시 window.location.href = '/login'로
// 강제 이동시키는데, 이 컴포넌트가 앱 전역(App 루트)에 항상 떠 있어서 비로그인 상태로
// 아무 페이지(/login 포함)에 있어도 마운트마다 /user를 호출 -> 401 -> 강제 새로고침 ->
// 다시 마운트 -> 401 ... 무한 새로고침 루프에 빠지는 문제가 있었다.
// 여기서는 순수 axios로 호출해 401을 조용히 catch만 하고 리다이렉트는 하지 않는다.
export const AuthProvider = ({ children }) => {
  const [status, setStatus] = useState("loading"); // loading | authenticated | anonymous
  const [user, setUser] = useState(null);

  const refresh = () => {
    setStatus("loading");
    return axios.get(`${process.env.REACT_APP_API_URL}/user`, { withCredentials: true })
      .then((resp) => {
        setUser(resp.data);
        setStatus("authenticated");
      })
      .catch(() => {
        setUser(null);
        setStatus("anonymous");
      });
  };

  const clear = () => {
    setUser(null);
    setStatus("anonymous");
  };

  useEffect(() => { refresh(); }, []);

  return (
    <AuthContext.Provider value={{ status, user, refresh, clear }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
