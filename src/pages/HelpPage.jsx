import React, { useState } from "react";
import {
  Button,
  Form,
  Input,
  Select,
  App,
  Typography,
  Card,
  Alert,
} from "antd";
import { SendOutlined, InfoCircleOutlined } from "@ant-design/icons";
import { sendFeedbackByEmail } from "../server/api";
import RichTextEditor from "../components/RichTextEditor";
// 引入组件常量
const { TextArea } = Input;
const { Option } = Select;
const { Text, Title } = Typography;

const HelpPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const { message, modal } = App.useApp();
  const onFinish = async (values) => {
    const { browser, content } = values;

    if (!content || (typeof content === "string" && !content.trim())) {
      message.error("发送的内容还是空的");
      return;
    }

    if (browser === "edge") {
      modal.confirm({
        title: "Edge 浏览器插件提醒",
        icon: <InfoCircleOutlined />,
        content: (
          <div>
            <p>
              关于 Edge 浏览器插件 V1.1.1 版本因账号认证问题暂时下架，
              <strong>对界面可能造成遮挡影响使用</strong>
            </p>
            <p>请及时从浏览器中移除，并更新至最新版本，感谢您的使用。</p>
            <p>
              进入扩展管理页面（<code>edge://extensions/</code>），将
              SangerboxNote 1.1.1 删除
            </p>
            <a
              href="/admin/images/uninstalllod.gif"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-500 hover:underline"
            >
              查看教程
            </a>
          </div>
        ),
        okText: "继续反馈",
        cancelText: "取消",
        onOk: () => sendFeedback(values),
      });
    } else {
      sendFeedback(values);
    }
  };

  const sendFeedback = async (values) => {
    const { email, browser, content } = values;
    const obj = {
      email,
      browser,
      version: navigator.userAgent,
      content,
    };
    setLoading(true);
    try {
      const response = await sendFeedbackByEmail(obj);
      if (response && response.code === 200) {
        message.success(response.message || "发送成功！");
        form.resetFields(); // 成功后重置表单
      } else {
        message.error(response?.message || "发送失败！");
      }
    } catch (err) {
      message.error("发送失败，请检查网络后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <App>
      <div className="w-full flex justify-center">
        <div className="w-[1240px] max-w-[100%] px-2 sm:px-4 md:px-0 space-y-4 ">
          <Title level={2} className="flex items-center gap-2">
            插件反馈
          </Title>
          <div className="flex justify-center">
            <Card >
              <Typography.Title level={3} className="text-center mb-6">
                SangerboxNote插件反馈
              </Typography.Title>

              {/* 全局提醒 */}
              <Alert
                message={
                  <>
                    关于 Edge 浏览器插件 V1.1.1
                    版本因账号认证问题暂时下架，请及时从浏览器中移除，以免影响使用，并及时更新至最新版本，感谢您的使用。
                    &nbsp;&nbsp;
                    <a
                      href="http://note.sangerbox.com/admin/images/uninstalllod.gif"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-red-500 font-medium"
                    >
                      查看教程
                    </a>
                  </>
                }
                type="warning"
                showIcon
                className="mb-6"
              />

              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                requiredMark={false}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Form.Item
                    label={<Text strong>请输入邮箱</Text>}
                    name="email"
                    rules={[
                      { required: true, message: "请输入邮箱" },
                      { type: "email", message: "邮箱格式错误" },
                    ]}
                  >
                    <Input
                      placeholder="请输入邮箱（必要时会通过邮件回复）"
                      size="large"
                    />
                  </Form.Item>

                  <Form.Item
                    label={<Text strong>请选择您使用的浏览器</Text>}
                    name="browser"
                    rules={[
                      { required: true, message: "请选择目前使用的浏览器" },
                    ]}
                  >
                    <Select placeholder="请选择您使用的浏览器" size="large">
                      <Option value="edge">Edge（微软）</Option>
                      <Option value="firefox">Firefox（火狐）</Option>
                      <Option value="google">Google Chrome（谷歌）</Option>
                      <Option value="360">360</Option>
                    </Select>
                  </Form.Item>
                </div>

                <Form.Item
                  label={
                    <Text strong>在此输入您的意见或反馈 (支持图文排版)</Text>
                  }
                  name="content"
                  rules={[{ required: true, message: "反馈内容不能为空" }]}
                >
                  <RichTextEditor placeholder="请输入您的反馈内容..." />
                </Form.Item>

                <div className="flex justify-end mt-4">
                  <Button
                    type="primary"
                    htmlType="submit"
                    icon={<SendOutlined />}
                    loading={loading}
                    size="large"
                  >
                    提交反馈
                  </Button>
                </div>
              </Form>
            </Card>
          </div>
        </div>
      </div>
    </App>
  );
};

export default HelpPage;
