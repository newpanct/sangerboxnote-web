import { useState } from "react";
import { Alert, Button, Card, Collapse, Image, Typography } from "antd";
import {
  WarningOutlined,
  DownloadOutlined,
  ChromeOutlined,
  BaiduOutlined,
} from "@ant-design/icons";
const { Text, Paragraph, Title } = Typography;
const { Panel } = Collapse;

/* ====== 安装步骤数据  ====== */
const steps = [
  {
    title: "第1步：下载",
    image: "/doc/1.png",
    content: (
      <>
        <Paragraph>点击下方链接下载插件压缩包：</Paragraph>
        <Button
          type="link"
          icon={<DownloadOutlined />}
          className="!p-0 !h-auto !text-[#1677ff] hover:!text-[#4285F4] font-bold text-base"
        >
          <a
            href="http://218.108.182.182:9000/pubmed/DownFile/WebCatche?fileName=note/sangerbox-note-1.1.4c.zip"
            target="_blank"
            rel="noreferrer"
          >
            下载 SangerboxNote 插件压缩包
          </a>
        </Button>

        <div className="mt-3 p-3 border-l-4 border-yellow-500 bg-yellow-50 rounded-sm">
          <Paragraph className="!mb-0">
            Safari 用户可通过百度网盘下载，提取码为：
            <Text strong className="text-red-600 ml-1">
              fhbh
            </Text>
          </Paragraph>
          <Button
            type="link"
            icon={<BaiduOutlined />}
            className="!p-0 !h-auto !text-[#1677ff] hover:!text-[#4285F4] font-bold text-base"
          >
            <a
              href="https://pan.baidu.com/s/1Rso5HNqXjGldzZgrjtw5ew?pwd=fhbh"
              target="_blank"
              rel="noreferrer"
            >
              百度网盘下载地址
            </a>
          </Button>
        </div>
      </>
    ),
  },
  {
    title: "第2步：进入扩展页面",
    image: "/doc/2.png",
    content: (
      <>
        <Paragraph>
          请在浏览器的地址栏中输入以下扩展程序管理页面的地址：
        </Paragraph>
        <div className="space-y-2">
          <div className="p-3 bg-gray-100 rounded-lg shadow-sm">
            <Text strong>Google Chrome:</Text>
            <Text code copyable className="ml-2 bg-gray-200">
              chrome://extensions
            </Text>
          </div>
          <div className="p-3 bg-gray-100 rounded-lg shadow-sm">
            <Text strong>Microsoft Edge:</Text>
            <Text code copyable className="ml-2 bg-gray-200">
              edge://extensions
            </Text>
          </div>
        </div>
        <Paragraph className="mt-3 text-sm text-gray-500 flex items-center">
          <ChromeOutlined className="mr-1" /> 点击右侧的代码块可以快速复制地址。
        </Paragraph>
      </>
    ),
  },
  {
    title: "第3步：打开开发者模式",
    image: "/doc/3.png",
    content: (
      <>
        <Paragraph>
          在扩展程序管理页面中，您需要找到右上角或左上角的“**开发者模式**”开关并**开启**。
        </Paragraph>
        <blockquote className="border-l-4 border-red-500 pl-4 py-2 my-3  bg-gray-200 text-red-500 italic rounded-sm">
          启用开发者模式是手动安装未打包插件的必要条件。
        </blockquote>
        <Paragraph>
          开启后，页面顶部会出现“加载已解压的扩展程序”等按钮。
        </Paragraph>
      </>
    ),
  },
  {
    title: "第4步：拖拽安装",
    image: "/doc/4.png",
    content: (
      <>
        <Paragraph>
          找到您下载的 **SangerboxNote 压缩包**（通常是 `.zip` 文件）。
        </Paragraph>
        <Paragraph>
          将此压缩包文件直接**拖拽**到浏览器的**扩展程序管理页面**中。浏览器会自动识别并加载插件。
        </Paragraph>
        <Paragraph className="text-green-600 font-medium">
          加载成功后，插件会立即显示在列表中。
        </Paragraph>
      </>
    ),
  },
  {
    title: "第5步：启用插件",
    image: "/doc/5.png",
    content: (
      <>
        <Paragraph>
          安装完成后，点击浏览器工具栏上的“插件图标”（可能需要点击拼图图标找到它）。
        </Paragraph>
        <Paragraph>
          **固定** SangerboxNote 图标，并点击它，确认弹窗能正常显示。
        </Paragraph>
        <Paragraph className="font-bold text-lg text-[#1677ff] mt-4">
          恭喜！现在您可以开始使用 SangerboxNote 提供的各项功能了。
        </Paragraph>
      </>
    ),
  },
];

export default function DocPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="w-full flex justify-center">
      <div className="w-[1240px] max-w-[95%] px-2 sm:px-4 md:px-0 space-y-8">
        {/* 标题 */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <Title level={2} className="flex items-center gap-2">
            SangerboxNote 插件安装说明
          </Title>

          <Button
            type="primary"
            size="large"
            className="bg-[#1677ff] hover:!bg-[#4285F4] w-full md:w-auto"
          >
            <a
              href="http://218.108.182.182:9000/pubmed/DownFile/WebCatche?fileName=note/sangerbox-note-1.1.4c.zip"
              target="_blank"
              rel="noreferrer"
              className="text-white flex items-center"
            >
              <DownloadOutlined className="mr-1" />
              下载压缩包
            </a>
          </Button>
        </div>

        {/* 重要提示 */}
        <Alert
          type="warning"
          showIcon
          icon={<WarningOutlined className="text-yellow-600" />}
          className="
            bg-yellow-50
            border border-yellow-200
            rounded-xl
            shadow-sm
          "
          message={
            <div className="text-xl font-bold text-yellow-700 mb-1">
              重要提示
            </div>
          }
          description={
            <div className="text-gray-700 text-base leading-relaxed">
              在使用新版本之前，请务必在浏览器的扩展程序管理页面
              <strong className="text-yellow-700 mx-1">移除或禁用旧版本</strong>
              插件，以避免冲突。
              <a
                className="ml-3 text-yellow-700 underline hover:text-yellow-800 font-medium"
                target="_blank"
                href="http://note.sangerbox.com/admin/images/uninstalllod.gif"
                rel="noreferrer"
              >
                查看卸载和禁用教程
              </a>
            </div>
          }
        />

        {/* 安装步骤 */}
        <h2 className="text-2xl font-bold border-l-4 border-[#1677ff] pl-3 text-gray-800">
          插件安装步骤详解
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {/* 步骤组件 - 使用索引判断图片位置 */}
          {steps.map((item, index) => {
            const isImageLeft = index % 2 === 0;
            // 渲染图片部分
            const imageElement = (
              <div className="w-full md:w-1/2 flex justify-center p-4">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl shadow-xl transition-shadow duration-300 hover:shadow-2xl">
                  <div className="bg-white rounded-lg shadow-md p-3">
                    <Image
                      src={item.image}
                      alt={item.title}
                      className="rounded-md w-full max-h-[220px] md:max-h-[280px] object-contain"
                    />
                  </div>
                </div>
              </div>
            );

            // 渲染文本部分
            const contentElement = (
              <div className="w-full md:w-1/2 flex flex-col justify-center p-4 text-base space-y-3">
                <div className="text-gray-800 leading-relaxed">
                  {item.content}
                </div>
              </div>
            );

            return (
              <Card
                key={item.title}
                className="shadow-lg border-t-4 border-[#1677ff] transition-transform duration-300 "
              >
                {/* 标题 */}
                <h3 className="text-xl font-bold mb-3 flex items-center gap-3 text-gray-900">
                  <span className="w-9 h-9 rounded-full bg-[#1677ff] text-white flex items-center justify-center text-lg font-extrabold shadow-md">
                    {index + 1}
                  </span>
                  {item.title}
                </h3>

                {/* 图片 */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-3 rounded-xl shadow-inner mb-4">
                  <div className="bg-white rounded-lg shadow p-2">
                    <Image
                      src={item.image}
                      alt={item.title}
                      className="rounded-md w-full h-[180px] object-contain"
                    />
                  </div>
                </div>

                {/* 文字 */}
                <div className="text-gray-800 leading-relaxed text-sm space-y-2">
                  {item.content}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
