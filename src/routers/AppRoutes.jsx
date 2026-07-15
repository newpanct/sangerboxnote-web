import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "../components/ProtectedRoute";

import HomePage from "../pages/HomePage";
import DocPage from "../pages/DocPage";
import HelpPage from "../pages/HelpPage";
import IndividualPage from "../pages/IndividualPage";
import VersionPage from "../pages/VersionPage";
import CollectPage from "../pages/CollectPage";
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage"; 

export default function AppRoutes() {
  return (
    <Routes>
      {/* 登录页面 */}
      <Route path="/login" element={<LoginPage />} />

      {/* 公开区域 */}
      <Route path="/" element={<MainLayout />}>
        <Route path="doc" element={<DocPage />} />
        <Route path="version" element={<VersionPage />} />
      </Route>

      {/* 受保护区域 */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="help" element={<HelpPage />} />
          <Route path="individual" element={<IndividualPage />} />
          <Route path="collect" element={<CollectPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
