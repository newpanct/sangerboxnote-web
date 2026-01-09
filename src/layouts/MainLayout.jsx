import { Grid } from "antd";
import { useState } from "react";
import { Layout, Menu, Avatar, Switch, ConfigProvider, Dropdown,Drawer, Button  } from "antd";
import {
  UserOutlined,
  MoonOutlined,
  SunOutlined,
  LogoutOutlined,
  MenuOutlined
} from "@ant-design/icons";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import { logoutApi } from "../server/api";
const { useBreakpoint } = Grid;
const HEADER_HEIGHT = 64;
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
  const navigate = useNavigate();
  const screens = useBreakpoint();
  const isMobile = !screens.md;   // md以下都算手机
  const [open, setOpen] = useState(false);

  const handleLogout = async () => {
    await logoutApi();
    navigate("/login");
  };

  return (
    <ConfigProvider>
      <Layout className="min-h-screen">
        <Header
          className="fixed top-0 z-50 w-full flex items-center justify-between border-b"
          style={{
            height: isMobile ? 56 : 64,
            padding: isMobile ? "0 16px" : "0 10vw",
            backgroundColor: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(6px)",
          }}
        >
          {/* 左侧 Logo */}
          <div className="flex items-center gap-2">
            <img src="/logo1.png" alt="logo" className="h-8" />
          </div>

          {/* PC 菜单 */}
          {!isMobile && (
            <div className="flex items-center gap-4">
              <Menu
                mode="horizontal"
                selectedKeys={[selectedKey]}
                items={menuItems}
                className="bg-transparent"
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
              >
                <Avatar
                  size={36}
                  icon={<UserOutlined />}
                  className="cursor-pointer"
                />
              </Dropdown>
            </div>
          )}

          {/* 手机端 ☰ */}
          {isMobile && (
            <Button
              type="text"
              icon={<MenuOutlined style={{ fontSize: 22 }} />}
              onClick={() => setOpen(true)}
            />
          )}
        </Header>

        {/* 手机端抽屉菜单 */}
        <Drawer
          placement="right"
          open={open}
          onClose={() => setOpen(false)}
          width={260}
        >
          <Menu
            mode="vertical"
            selectedKeys={[selectedKey]}
            items={menuItems}
            onClick={() => setOpen(false)}
          />

          <div className="mt-4 border-t pt-4">
            <Button
              danger
              icon={<LogoutOutlined />}
              block
              onClick={handleLogout}
            >
              退出登录
            </Button>
          </div>
        </Drawer>

        <Content style={{ marginTop: isMobile ? 56 : 64, padding: 8 }}>
          <Outlet />
        </Content>
      </Layout>
    </ConfigProvider>
  );
}

