import { Grid, Modal } from "antd";
import { useState } from "react";
import {
  Layout,
  Space,
  Menu,
  Avatar,
  Typography,
  Switch,
  ConfigProvider,
  Dropdown,
  Drawer,
  Button,
} from "antd";
import {
  UserOutlined,
  MoonOutlined,
  SunOutlined,
  LogoutOutlined,
  MenuOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import { logoutApi } from "../server/api";
const { useBreakpoint } = Grid;
const HEADER_HEIGHT = 64;
const { Header, Content, Footer } = Layout;
const { Text } = Typography;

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
  const isMobile = !screens.md; // md以下都算手机
  const [open, setOpen] = useState(false);
  const [openLogout, setOpenLogout] = useState(false);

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
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo1.png" alt="logo" className="h-8 cursor-pointer" />
          </Link>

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
                      onClick: () => {
                        setOpenLogout(true);
                      },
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
              onClick={() => setOpenLogout(true)}
            >
              退出登录
            </Button>
          </div>
        </Drawer>

        <Content style={{ marginTop: isMobile ? 56 : 64, padding: 8 }}>
          <Outlet />
          {/* <Footer className="text-center bg-white px-80">
        <Space style={{ fontSize: "12px", color: "gray" }}>
          版权所有：Copyright © 2017 - 2021 杭州慕谷科技有限公司
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
          >
            SangerBox研发部浙ICP备18023291号
          </a>
        </Space>
      </Footer> */}
        </Content>
      </Layout>

      <Modal
        title={<Text strong>确认注销</Text>}
        okText="确认注销"
        cancelText="取消"
        open={openLogout}
        onOk={handleLogout}
        onCancel={() => setOpenLogout(false)}
        maskClosable={false}
        width={400}
      >
        <Space
          direction="vertical"
          size="middle"
          align="center"
          style={{ width: "100%", padding: "16px 0" }}
        >
          <ExclamationCircleOutlined
            style={{ fontSize: "48px", color: "#ff4d4f" }}
          />

          <Text>您确定要注销当前登录吗？</Text>

          <Text type="secondary" style={{ fontSize: "14px" }}>
            点击<Text strong>确认注销</Text>之后当前账户将退出登录，
            <br />
            需要重新登录才能继续使用
          </Text>
        </Space>
      </Modal>
    </ConfigProvider>
  );
}
