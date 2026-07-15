import { ConfigProvider, App as AntdApp } from "antd";
import AppRoutes from "./routers/AppRoutes";
export default function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          // colorPrimary: #1677ff,
        },
      }}
    >
      <AntdApp>
        <AppRoutes />
      </AntdApp>
    </ConfigProvider>
  );
}
