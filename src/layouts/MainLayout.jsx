import React from "react";
import {
  Layout,
  Menu,
  Avatar,
  Switch,
  ConfigProvider,
  Dropdown,
  theme as antdTheme,
} from "antd";
import {
  UserOutlined,
  MoonOutlined,
  SunOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import useTheme from "../hooks/useTheme";
import { logoutApi } from "../server/api";

const { Header, Content, Footer } = Layout;

const menuItems = [
  { key: "/", label: <Link to="/">笔记记录</Link> },
  { key: "/doc", label: <Link to="/doc">安装文档</Link> },
  { key: "/version", label: <Link to="/version">版本更新</Link> },
  { key: "/collect", label: <Link to="/collect">文章收藏</Link> },
  { key: "/individual", label: <Link to="/individual">历史记录</Link> },
  { key: "/help", label: <Link to="/help">插件反馈</Link> },
];

export default function MainLayout() {
  const location = useLocation();
  const selectedKey = location.pathname;
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const isDark = theme === "dark";

  const handleLogout = async () => {
    await logoutApi();
    navigate("/login");
  };

  const avatarMenu = (
    <Menu
      items={[
        {
          key: "logout",
          icon: <LogoutOutlined />,
          label: "退出登录",
          onClick: handleLogout,
        },
      ]}
    />
  );

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark
          ? antdTheme.darkAlgorithm
          : antdTheme.defaultAlgorithm,
      }}
    >
      <Layout
        className={`min-h-screen ${isDark ? "bg-gray-900" : "bg-[#F5F5F5]"}`}
      >
        <Header
          className={`px-10 flex items-center justify-evenly ${
            isDark ? "bg-gray-800 text-gray-100" : "bg-white text-gray-900"
          }`}
        >
          <img src="/logo1.png" alt="logo" className="h-10 w-auto" />

          <div className="flex items-center gap-4">
            <Menu
              mode="horizontal"
              selectedKeys={[selectedKey]}
              items={menuItems}
              className="flex-1 flex justify-center bg-transparent"
            />

            <Switch
              checkedChildren={<MoonOutlined />}
              unCheckedChildren={<SunOutlined />}
              checked={isDark}
              onChange={toggleTheme}
              style={{ backgroundColor: isDark ? undefined : "#BFBFBF" }}
            />
            <Dropdown
              menu={{
                items: [
                  {
                    key: "logout",
                    icon: <LogoutOutlined />,
                    label: "退出登录",
                    onClick: handleLogout,
                  },
                ],
              }}
              placement="bottomRight"
            >
              <Avatar
                size={{ xs: 24, sm: 32, md: 40, lg: 40 }}
                icon={<UserOutlined />}
                className="cursor-pointer"
              />
            </Dropdown>
          </div>
        </Header>

        <Content className="p-2">
          <div
            className={`rounded-lg min-h-full transition-colors ${
              isDark ? "bg-gray-900 text-gray-100" : "bg-[#F5F5F5] text-gray-900"
            }`}
          >
            <Outlet />
          </div>
        </Content>

        <Footer
          className={`text-center ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}
        >
          © {new Date().getFullYear()} Sangerbox Note — All Rights Reserved
        </Footer>
      </Layout>
    </ConfigProvider>
  );
}
