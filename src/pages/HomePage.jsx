import { useEffect, useState } from "react";
import { Row, Col, Card, Timeline, Tag, Typography, Button, Space } from "antd";
import {
  MonitorOutlined,
  StarOutlined,
  CompassOutlined,
  StarTwoTone,
  StarFilled,
  DownloadOutlined,
} from "@ant-design/icons";
import { getUserAllCollect, getAllVersion, getUserVisit } from "../server/api";
import { Line } from "@ant-design/charts";

export default function HomePage() {
  const [addUp, setAddUp] = useState(null);
  const [collect, setCollect] = useState(null);
  const [version, setVersion] = useState(null);
  const mockAddUp = {
    img_time: ["01", "02", "03", "04", "05", "06", "07"],
    img_visit: [1, 5, 3, 8, 7, 4, 6],
    img_collect: [1, 2, 2, 3, 4, 2, 3],
  };
  const chartData =
    addUp?.img_time?.map((time, index) => ({
      time,
      visit: mockAddUp.img_visit[index],
      collect: mockAddUp.img_collect[index],
    })) || [];
  const config = {
    data: [
      ...chartData.map((item) => ({
        time: item.time,
        value: item.visit,
        type: "访问",
      })),
      ...chartData.map((item) => ({
        time: item.time,
        value: item.collect,
        type: "收藏",
      })),
    ],
    xField: "time",
    yField: "value",
    seriesField: "type",
    smooth: true,
    height: window.innerWidth < 768 ? 200 : 260,
    autoFit: true,
    point: {
      size: 4,
      shape: "circle",
    },
    legend: {
      position: "top",
    },
  };

  useEffect(() => {
    fetchAddUp();
    fetchCollect();
    fetchAllVersion();
  }, []);
  const fetchAddUp = async () => {
    try {
      const result = await getUserVisit();
      if (result.code === 200) {
        const list = JSON.parse(result.data);
        setAddUp(list);
      }
    } catch (error) {
    } finally {
    }
  };

  const fetchCollect = async () => {
    try {
      const result = await getUserAllCollect();
      if (result.code === 200) {
        setCollect(result.data);
      }
    } catch (error) {
    } finally {
    }
  };

  const fetchAllVersion = async () => {
    try {
      const result = await getAllVersion();
      if (result.code === 200) {
        setVersion(result.data);
      }
    } catch (error) {
    } finally {
    }
  };

  return (
    <div className="h-screen ">
      <Row gutter={16}>
        <Col xs={24} sm={12} md={12} lg={6}>
          <Card
            title="昨日访问"
            variant="borderless"
            className="shadow-sm rounded-lg"
          >
            <div className="flex items-center justify-evenly">
              <span className="text-3xl font-semibold">
                {addUp?.today_visit ?? "--"}
              </span>
              <div className="w-px h-10 bg-gray-200 mx-4" />
              <MonitorOutlined style={{ fontSize: 36 }} />
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={12} lg={6}>
          <Card
            title="昨日收藏"
            variant="borderless"
            className="shadow-sm rounded-lg"
          >
            <div className="flex items-center justify-evenly">
              <span className="text-3xl font-semibold">
                {addUp?.today_collect ?? "--"}
              </span>
              <div className="w-px h-10 bg-gray-200 mx-4" />
              <StarOutlined style={{ fontSize: 36 }} />
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={12} lg={6}>
          <Card
            title="累计访问"
            variant="borderless"
            className="shadow-sm rounded-lg"
          >
            <div className="flex items-center justify-evenly">
              <span className="text-3xl font-semibold">
                {addUp?.add_visit ?? "--"}
              </span>
              <div className="w-px h-10 bg-gray-200 mx-4" />
              <CompassOutlined style={{ fontSize: 36 }} />
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={12} lg={6}>
          <Card
            title="累计收藏"
            variant="borderless"
            className="shadow-sm rounded-lg"
          >
            <div className="flex items-center justify-evenly">
              <span className="text-3xl font-semibold">
                {addUp?.add_collect ?? "--"}
              </span>
              <div className="w-px h-10 bg-gray-200 mx-4" />
              <StarFilled style={{ fontSize: 36 }} />
            </div>
          </Card>
        </Col>
      </Row>
      <Row gutter={16} className="mt-2">
        {/* 累计 + 版本 + 声明 */}
        <Col  xs={24} lg={16}>
          <Card
            title="累计"
            variant="borderless"
            className="shadow-sm rounded-lg"
          >
            {addUp && <Line {...config} />}
          </Card>
          <Row gutter={16} className="mt-2">
            <Col xs={24} md={12}>
              <Card
                title="版本更新"
                variant="borderless"
                className="shadow-sm rounded-lg overflow-hidden"
              >
                <div  className="max-h-[400px] overflow-y-auto pr-2">
                <Timeline
                  items={(version || []).map((item, index) => ({
                    color: index === 0 ? "green" : "gray",
                    children: (
                      <div>
                        {/* 版本头部 */}
                        <Space align="center" size={8}>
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
                          >
                            查看说明
                          </Button>
                        </Space>

                        {/* 更新内容 */}
                        <div
                          className="mt-2 text-gray-700"
                          dangerouslySetInnerHTML={{ __html: item.remarks }}
                        />

                        {/* 下载 / 查看 */}
                      </div>
                    ),
                  }))}
                />

                </div>
              </Card>
            </Col>
            <Col  xs={24} md={12}>
              <Card
                title="免责声明"
                variant="borderless"
                className="shadow-sm rounded-lg"
              >
                <div className="text-lg">
                  1、预测影响因子，根据当前引用，发布论文数据环比计算获得，与实际结果可能存在差异。
                </div>
                <div className="text-lg">
                  2、影响因子，分区信息，警告信息等数据由第三方获得，如有误差请及时反馈，我们会尽快核实修正，与本单位无关。
                </div>
              </Card>
            </Col>
          </Row>
        </Col>
        {/* 收藏 */}
        <Col  xs={24} lg={8}>
          <Card
            title="收藏"
            variant="borderless"
            className="shadow-sm rounded-lg"
          ></Card>
        </Col>
      </Row>
    </div>
  );
}
