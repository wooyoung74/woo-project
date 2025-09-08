import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = () => {
  const accessToken = localStorage.getItem("accessToken");
  const location = useLocation();

  const publicPaths = ["/login", "/join"];

  // 공개 경로면 무조건 허용
  if (publicPaths.includes(location.pathname)) {
    return <Outlet />;
  }

  // 보호된 경로는 토큰 없으면 로그인으로 리다이렉트
  return accessToken ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;