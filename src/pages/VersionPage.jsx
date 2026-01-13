import { useEffect, useState } from "react";
import { getAllVersion } from "../server/api";
import {
  message,
  Timeline,
  Space,
  Tag,
  Typography,
  Button,
  Collapse,
  Badge,
  Spin,
  Empty,
} from "antd";
import {
  EyeOutlined ,
  RocketOutlined,
} from "@ant-design/icons";

const { Panel } = Collapse;
const { Text, Title } = Typography;

export default function VersionPage() {
  const [versions, setVersions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchVersions = async () => {
    setLoading(true);
    try {
      const result = await getAllVersion();
      if (result?.code === 200) {
        setVersions(result?.data || []);
      } else {
        message.error(result?.message || "获取版本数据失败");
      }
    } catch (error) {
      message.error("网络异常，请稍后再试");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVersions();
  }, []);

  // 渲染版本详情内容
  const renderContent = (remarks) => (
    <div
      className=" text-gray-600 prose prose-sm max-w-none bg-gray-50 p-4 rounded-lg border border-gray-100"
      dangerouslySetInnerHTML={{ __html: remarks }}
    />
  );

  return (
    <div className="w-full flex justify-center  min-h-screen">
      <div className="w-[1240px] max-w-[95%]  rounded-2xl ">
        <Title level={2} className="flex items-center gap-2">
          更新日志
        </Title>
        <div className="p-4 bg-white rounded-2xl">
          <Spin spinning={loading}>
            {versions.length > 0 ? (
              <Timeline mode="left">
                {versions.map((item, index) => {
                  const isLatest = index === 0;

                  return (
                    <Timeline.Item
                      key={item.version}
                      color={isLatest ? "#10b981" : "#d1d5db"}
                      dot={
                        isLatest ? (
                          <RocketOutlined style={{ fontSize: "18px" }} />
                        ) : null
                      }
                    >
                      <div className={`ml-2 ${isLatest ? "mb-8" : "mb-4"}`}>
                        {/* 版本头部信息 */}
                        <Space align="center" size={12} wrap className="mb-2">
                          <Badge offset={[0, 0]} color="green">
                            <Tag
                              color={isLatest ? "green" : "default"}
                              className="text-base px-3 py-1 font-mono font-bold"
                            >
                              v{item.version}
                            </Tag>
                          </Badge>

                          <Text type="secondary" className="text-sm">
                            发布于 {item.createTime}
                          </Text>

                          {isLatest && <Tag color="gold">最新版本</Tag>}

                          <Button
                            type="link"
                            size="small"
                            icon={<EyeOutlined  />}
                            href={item.download}
                            target="_blank"
                            className="flex items-center"
                          >
                            查看说明
                          </Button>
                        </Space>

                        {/* 内容区域：最新版本直接显示，旧版本折叠 */}
                        {isLatest ? (
                          <div className=" border-green-500 ">
                            {renderContent(item.remarks)}
                          </div>
                        ) : (
                          <Collapse
                            ghost
                            expandIconPosition="end"
                            className="bg-transparent"
                          >
                            <Panel
                              header={<Text>查看变更详情...</Text>}
                              key="1"
                              className="border-none p-0"
                            >
                              {renderContent(item.remarks)}
                            </Panel>
                          </Collapse>
                        )}
                      </div>
                    </Timeline.Item>
                  );
                })}
              </Timeline>
            ) : (
              !loading && <Empty description="暂无版本数据" />
            )}
          </Spin>
        </div>
      </div>
    </div>
  );
}
