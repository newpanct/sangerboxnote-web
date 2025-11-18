import { useEffect, useState } from "react";
import { Row, Col, Card } from "antd";
import {
  MonitorOutlined,
  StarOutlined,
  CompassOutlined,
  StarTwoTone,
  StarFilled,
} from "@ant-design/icons";
import { getUserAllCollect, getAllVersion, getUserVisit } from "../server/api";
import { Line } from "@ant-design/charts";

export default function Home() {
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
    height: 260,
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
        console.log("getUserVisit数据：", list);
        console.log("getUserVisit数据：", list.add_visit);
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
        console.log("getUserAllCollect数据：", result.data);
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
        console.log("getAllVersion数据：", result.data);
        setVersion(result.data);
      }
    } catch (error) {
    } finally {
    }
  };

  return (
    <>
      <Row gutter={16}>
        <Col span={6}>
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

        <Col span={6}>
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

        <Col span={6}>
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

        <Col span={6}>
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
        <Col span={16}>
          <Card
            title="累计"
            variant="borderless"
            className="shadow-sm rounded-lg"
          >
            {addUp && <Line {...config} />}
          </Card>
          <Row gutter={16} className="mt-2">
            <Col span={12}>
              <Card
                title="版本"
                variant="borderless"
                className="shadow-sm rounded-lg"
              ></Card>
            </Col>
            <Col span={12}>
              <Card
                title="免责声明"
                variant="borderless"
                className="shadow-sm rounded-lg"
              ></Card>
            </Col>
          </Row>
        </Col>
        {/* 收藏 */}
        <Col span={8}>
          <Card
            title="收藏"
            variant="borderless"
            className="shadow-sm rounded-lg"
          ></Card>
        </Col>
      </Row>
    </>
  );
}
