import React, { useState } from "react";
import { Form, Input, Button, Checkbox, message } from "antd";
import useTheme from "../hooks/useTheme";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../server/api";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const { theme } = useTheme();
  const navigate = useNavigate();
  const isDark = theme === "dark";

  // 使用 Antd v5 推荐的 useMessage
  const [messageApi, contextHolder] = message.useMessage();

  // 记住密码
  const rememberFromLocal = localStorage.getItem("remember") === "true";
  const [remember, setRemember] = useState(rememberFromLocal);

  const [form] = Form.useForm();
  const initialValues = {
    username: remember ? localStorage.getItem("username") || "" : "",
    password: remember ? localStorage.getItem("password") || "" : "",
    remember: remember,
  };

  const handleLogin = async (values) => {
    setLoading(true);

    try {
      const res = await loginApi({
        username: values.username,
        password: values.password,
      });

      console.log("登录返回数据：", res);
      if (res.code === 200) {
        // 如果记住密码，存储用户名密码
        if (values.remember) {
          localStorage.setItem("remember", "true");
          localStorage.setItem("username", values.username);
          localStorage.setItem("password", values.password);
        } else {
          localStorage.setItem("remember", "false");
          localStorage.removeItem("username");
          localStorage.removeItem("password");
        }

        messageApi.success("登录成功！");
        navigate("/");
      } else {
        messageApi.error(res.msg || "登录失败");
      }
    } catch (err) {
      messageApi.error("网络错误，请稍后再试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`
        w-screen h-screen flex items-center justify-center 
        bg-cover bg-center transition-colors
        ${isDark ? "bg-gray-900" : "bg-gray-50"}
      `}
      style={{ backgroundImage: "url('/back.svg')" }}
    >
      {/* 渲染 contextHolder */}
      {contextHolder}

      <div
        className={`
          p-8 rounded-2xl w-full max-w-sm shadow-xl backdrop-blur-md
          transition-all
          ${isDark ? "bg-white/10 text-gray-100" : "bg-white/90 text-gray-800"}
        `}
      >
        <div className="flex flex-col items-center mb-4">
          <img src="/logo1.png" alt="logo" className="h-12 w-auto mb-2" />
          <h2 className="text-2xl font-semibold text-center">
            桑 格 笔 记 助 手
          </h2>
        </div>

        <Form
          form={form}
          name="login"
          layout="vertical"
          onFinish={handleLogin}
          initialValues={initialValues}
          className="dark:text-gray-200"
        >
          <Form.Item
            label="账号"
            name="username"
            rules={[{ required: true, message: "请输入Sangerbox账号" }]}
          >
            <Input placeholder="请输入Sangerbox账号" size="large" />
          </Form.Item>

          <Form.Item
            label="密码"
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <Input.Password placeholder="请输入密码" size="large" />
          </Form.Item>

          <div className="flex items-center justify-between mb-1">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox onChange={(e) => setRemember(e.target.checked)}>
                记住密码
              </Checkbox>
            </Form.Item>

            <a
              href="http://vip.sangerbox.com/forget.html"
              className="text-blue-500 hover:underline"
            >
              忘记密码
            </a>
          </div>

          <Form.Item>
            <Button
              block
              htmlType="submit"
              loading={loading}
              size="large"
              className="mt-2"
            >
              {loading ? "登录中..." : "登录"}
            </Button>
          </Form.Item>

          <div className="text-center mt-2">
            <span className="text-gray-600 dark:text-gray-300">
              没有账号？
            </span>
            <a
              href="http://vip.sangerbox.com/register.html"
              className="text-blue-500 hover:underline ml-1"
            >
              立即注册
            </a>
          </div>
        </Form>
      </div>
    </div>
  );
}
