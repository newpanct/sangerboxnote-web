import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute() {
  const token = localStorage.getItem("authorization");
  
  // 未登录 → 跳转到登录页
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // 已登录 → 放行子路由
  return <Outlet />;
}
