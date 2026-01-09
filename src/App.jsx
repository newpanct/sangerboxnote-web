import { Routes, Route } from "react-router-dom";
import { ConfigProvider, App as AntdApp } from "antd";
import MainLayout from "./layouts/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import HomePage from "./pages/HomePage";
import DocPage from "./pages/DocPage";
import HelpPage from "./pages/HelpPage";
import IndividualPage from "./pages/IndividualPage";
import VersionPage from "./pages/VersionPage";
import CollectPage from "./pages/CollectPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";

// 定义新的主题色
const newPrimaryColor = "#221F68";

export default function App() {
  return (
    // 使用 ConfigProvider 包装整个应用，并配置主题
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: newPrimaryColor, // 设置主题色为 #221F68
        },
        // 可以在这里进一步配置组件级主题，例如按钮、链接等
        // components: {
        //   Button: {
        //     colorPrimary: newPrimaryColor,
        //   },
        // },
      }}
    >
      <AntdApp>
        <Routes>
          {/* 登录页面，无需守卫 */}
          <Route path="/login" element={<LoginPage />} />

          {/* 受保护的区域 */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<HomePage />} />
              <Route path="doc" element={<DocPage />} />
              <Route path="help" element={<HelpPage />} />
              <Route path="individual" element={<IndividualPage />} />
              <Route path="version" element={<VersionPage />} />
              <Route path="collect" element={<CollectPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Routes>
      </AntdApp>
    </ConfigProvider>
  );
}
