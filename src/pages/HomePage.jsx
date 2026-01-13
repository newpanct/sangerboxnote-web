import { useEffect, useState } from "react";
import {
  Row,
  Col,
  Card,
  Timeline,
  Tag,
  Typography,
  Button,
  Space,
  Skeleton,
  Empty,
  message,
} from "antd";
import {
  MonitorOutlined,
  StarOutlined,
  CompassOutlined,
  StarTwoTone,
  StarFilled,
  DownloadOutlined,
} from "@ant-design/icons";
import {
  getUserAllCollect,
  getAllVersion,
  getUserVisit,
  delIndividual,
} from "../server/api";
import { Line } from "@ant-design/plots";
import RecordItem from "../components/RecordItem";
import AllRecord from "../components/AllRecord";
const { Text } = Typography;

export default function HomePage() {
  const [loadingAddUp, setLoadingAddUp] = useState(true);
  const [loadingVersion, setLoadingVersion] = useState(true);
  const [addUp, setAddUp] = useState(null);
  const [params, setParams] = useState({});
  const [version, setVersion] = useState(null);
  const [open, setOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deletingIds, setDeletingIds] = useState([]);
  const chartData =
    addUp?.img_time?.flatMap((time, index) => [
      {
        time,
        type: "访问量",
        value: Number(addUp.img_visit[index] || 0),
      },
      {
        time,
        type: "收藏量",
        value: Number(addUp.img_collect[index] || 0),
      },
    ]) || [];

  const config = {
    data: chartData,
    height: 260,
    xField: "time",
    yField: "value",
    colorField: "type", // 访问量 / 收藏量
    // 平滑曲线
    shapeField: "smooth",
    scale: {
      color: {
        range: ["#5B8FF9", "#5AD8A6"],
      },
    },
    // 右上角图例 + 数值
    legend: {
      position: "top-right",
      itemValue: {
        style: {
          fill: "#333",
          fontSize: 13,
        },
        formatter: (name, datum) => {
          // 显示当前系列的最后一个值
          const arr = chartData.filter((i) => i.type === name);
          return arr[arr.length - 1]?.value ?? "--";
        },
      },
    },

    // 曲线末尾显示数字（像你 demo 那样）
    label: {
      text: (d) => d.value,
      selector: "last",
      style: {
        fontSize: 12,
        fill: "#333",
      },
    },
    point: {
      size: 3,
      shape: "circle",
    },
    interaction: {
      brushFilter: true,
      tooltip: {
        shared: true,
      },
    },
  };

  const fetchAddUp = async () => {
    try {
      setLoadingAddUp(true);
      const result = await getUserVisit();
      if (result.code === 200) {
        const list = JSON.parse(result.data);
        setAddUp(list);
      }
    } catch (error) {
    } finally {
      setLoadingAddUp(false);
    }
  };

  const fetchAllVersion = async () => {
    try {
      setLoadingVersion(true);
      const result = await getAllVersion();
      if (result.code === 200) {
        setVersion(result.data);
      }
    } catch (error) {
    } finally {
      setLoadingVersion(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      setDeletingIds((prev) => [...prev, params.id]);
      const payload = {
        is: 0,
        id: params.id,
        title: params.title,
      };

      const res = await delIndividual(payload);
      if (res?.code === 200) {
        message.success(`删除${params.title}成功！`);
        setCurrentItems((list) => list.filter((item) => item.id !== params.id));
        setOpen(false);
      } else {
        message.success(`删除${params.title}失败！`);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setDeleting(false);
      setDeletingIds((prev) => [...prev, params.id]);
    }
  };
  
  useEffect(() => {
    fetchAddUp();
    fetchAllVersion();
  }, []);

  return (
    <div className="flex flex-col " style={{ height: "calc(100vh - 80px)" }}>
      <div>
        <Row gutter={16}>
          <Col xs={24} sm={12} md={12} lg={6}>
            <Card
              title="昨日访问"
              variant="borderless"
              className="shadow-sm rounded-lg"
            >
              <div className="flex items-center justify-evenly">
                <span className="text-3xl font-semibold">
                  {loadingAddUp ? (
                    <Skeleton.Input active size="small" />
                  ) : (
                    addUp?.today_visit ?? "--"
                  )}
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
                  {loadingAddUp ? (
                    <Skeleton.Input active size="small" />
                  ) : (
                    addUp?.today_collect ?? "--"
                  )}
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
                  {loadingAddUp ? (
                    <Skeleton.Input active size="small" />
                  ) : (
                    addUp?.add_visit ?? "--"
                  )}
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
                  {loadingAddUp ? (
                    <Skeleton.Input active size="small" />
                  ) : (
                    addUp?.add_collect ?? "--"
                  )}
                </span>
                <div className="w-px h-10 bg-gray-200 mx-4" />
                <StarFilled style={{ fontSize: 36 }} />
              </div>
            </Card>
          </Col>
        </Row>
      </div>
      <Row gutter={16} className="mt-2 flex-1">
        {/* 累计 + 版本 + 声明 */}
        <Col xs={24} lg={16}>
          <Card
            title="最近累计"
            loading={loadingAddUp}
            variant="borderless"
            className="shadow-sm rounded-lg"
            bodyStyle={{
              padding:12
            }}
          >
            {!loadingAddUp && <Line {...config} />}
          </Card>
          <Row gutter={16} className="mt-2">
            <Col xs={24} md={12}>
              <Card
                title="版本更新"
                variant="borderless"
                className="shadow-sm rounded-lg"
                bodyStyle={{
                  padding: 12,
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                }}
                loading={loadingVersion}
              >
                <div
                  className="overflow-y-auto pt-2 pl-2"
                  style={{
                    height: "calc(100vh - 656px)",
                  }}
                >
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
            <Col xs={24} md={12}>
              <Card
                title="免责声明"
                variant="borderless"
                className="shadow-sm rounded-lg"
                bodyStyle={{
                  padding: 12,
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                }}
              >
                <div
                  className="overflow-y-auto pt-2 pl-2"
                  style={{
                    height: "calc(100vh - 656px)",
                  }}
                >
                  <div className="text-lg">
                    1、预测影响因子，根据当前引用，发布论文数据环比计算获得，与实际结果可能存在差异。
                  </div>
                  <div className="text-lg">
                    2、影响因子，分区信息，警告信息等数据由第三方获得，如有误差请及时反馈，我们会尽快核实修正，与本单位无关。
                  </div>
                </div>
              </Card>
            </Col>
          </Row>
        </Col>
        {/* 收藏 */}
        <Col xs={24} lg={8} className="h-full  flex flex-col">
          <Card
            title="文章收藏"
            variant="borderless"
            bodyStyle={{
              padding: 12,
              flex: 1,
              display: "flex",
              overflow: "hidden",
            }}
          >
            <div
              className="overflow-y-auto"
              style={{
                maxHeight: "calc(100vh - 310px)",
                minHeight: "calc(100vh - 310px)",
              }}
            >
                <AllRecord props={"collect"}/>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
