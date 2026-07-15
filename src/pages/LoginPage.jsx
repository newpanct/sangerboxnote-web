import React, { useState,useEffect } from "react";
import { Form, Input, Button, Checkbox, message } from "antd";
import { useNavigate,useSearchParams } from "react-router-dom";
import { loginApi } from "../server/api";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [messageApi, contextHolder] = message.useMessage();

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

  
  // ⭐ 读取 URL 中的 token
  const ssoToken = searchParams.get("token");

  useEffect(() => {
    if (!ssoToken) return;

    // 👉 这里假设这个 token 已经是「可用的登录 token」
    // 如果是一次性 SSO token，应该调后端接口换正式 token
    localStorage.setItem("authorization", ssoToken);

    messageApi.success("自动登录成功");

    // 直接进首页
    navigate("/", { replace: true });
  }, [ssoToken]);

  return (
    <div className="w-screen h-screen flex items-center justify-center relative overflow-hidden"
        style={{ backgroundImage: "url('/back.svg')",
        backgroundSize: "120% auto",
        backgroundPosition: "center 100%" }}>
      <div
        className="relative z-10 w-full px-4"
      >
        {/* 渲染 contextHolder */}
        {contextHolder}

        <div
          className="
            mx-auto w-full max-w-md
            bg-white/70 dark:bg-zinc-900/70
            backdrop-blur-xl
            rounded-3xl
            shadow-[0_30px_80px_rgba(0,0,0,0.12)]
            p-8 sm:p-10
            border border-white/40
          "
        >
          <div className="flex flex-col items-center mb-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-3"
              style={{ backgroundImage: "url('/noteLogo.svg')" }}
            ></div>

            <h2 className="text-2xl font-semibold tracking-wide">
              桑格笔记助手
            </h2>
          </div>
          <div className="space-y-5">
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
                <Input
                  size="large"
                  placeholder="请输入账号"
                  className="rounded-xl"
                />
              </Form.Item>

              <Form.Item
                label="密码"
                name="password"
                rules={[{ required: true, message: "请输入密码" }]}
              >
                <Input.Password
                  size="large"
                  placeholder="请输入密码"
                  className="rounded-xl"
                />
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
                  target="_blank"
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
                  className="
                    mt-4
                    rounded-xl
                    bg-[#221F68]
                    border-none
                    text-white
                    hover:!bg-[#221F68]
                    hover:!text-white
                    shadow-lg
                  "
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
                  target="_blank"
                >
                  立即注册
                </a>
              </div>
            </Form>
          </div>
        </div>
      </div>
    </div>
  );
}
