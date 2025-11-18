import { Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Doc from "./pages/Doc";
import Help from "./pages/Help";
import Individual from "./pages/Individual";
import Version from "./pages/Version";
import Collect from "./pages/Collect";
import Login from "./pages/Login";

export default function App() {
  return (
    <Routes>
      {/* 登录页面，无需守卫 */}
      <Route path="/login" element={<Login />} />

      {/* 受保护的区域 */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="doc" element={<Doc />} />
          <Route path="help" element={<Help />} />
          <Route path="individual" element={<Individual />} />
          <Route path="version" element={<Version />} />
          <Route path="collect" element={<Collect />} />
        </Route>
      </Route>
    </Routes>
  );
}
