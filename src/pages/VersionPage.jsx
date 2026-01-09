import { useEffect, useState } from "react";
import { getAllVersion } from "../server/api";
import { message, Timeline, Space, Tag, Typography, Button } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
export default function VersionPage() {
  const [version, setVersion] = useState([]);
  const [loading, setLoading] = useState(false);
  const handleVersion = async () => {
    try {
      const result = await getAllVersion();
      if (result?.code === 200) {
        setVersion(result?.data);
      } else {
        message.error(result?.message || "获取版本数据失败，请联系管理员！");
      }
    } catch (error) {
    } finally {
    }
  };
  useEffect(() => {
    handleVersion();
  }, []);
  return (
    <div className="w-full flex justify-center">
      <div className="w-[1240px] max-w-[95%] px-2 sm:px-4 md:px-0 space-y-8 flex flex-col overflow-x-hidden">
        <Timeline
          items={(version || []).map((item, index) => ({
            color: index === 0 ? "green" : "gray",
            children: (
              <div>
                {/* 版本头部 */}
                <Space
                  align="center"
                  size={8}
                  wrap
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-3"
                >
                  <Tag color={index === 0 ? "green" : "blue"}>
                    v{item.version}
                  </Tag>
                  <Typography.Text type="secondary">
                    {item.createTime}
                  </Typography.Text>
                  <Button
                    type="link"
                    icon={<DownloadOutlined />}
                    href={item.download}
                    target="_blank"
                    className="w-full sm:w-auto text-left px-0"
                  >
                    查看说明
                  </Button>
                </Space>

                <div
                  className="mt-2 text-gray-700 prose max-w-none overflow-x-auto"
                  dangerouslySetInnerHTML={{ __html: item.remarks }}
                />
              </div>
            ),
          }))}
        />
      </div>
    </div>
  );
}
