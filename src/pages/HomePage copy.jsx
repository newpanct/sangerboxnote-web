import { useEffect, useState } from "react";
import {
  Row,
  Col,
  Card,
  Timeline,
  Modal,
  Tag,
  Typography,
  Button,
  Space,
  message,
} from "antd";
import {
  MonitorOutlined,
  StarOutlined,
  CompassOutlined,
  StarTwoTone,
  StarFilled,
  DownloadOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import {
  getUserAllCollect,
  getAllVersion,
  getUserVisit,
  delIndividual,
} from "../server/api";
import { Line } from "@ant-design/plots";
import RecordItem from "../components/RecordItem";
const { Text } = Typography;

export default function HomePage() {
  const [addUp, setAddUp] = useState(null);
  const [collect, setCollect] = useState([]);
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

    // 颜色（和原后台蓝绿一致）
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
        console.log("list", list);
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
      } else {
        setCollect([]);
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

  return (
    <div
      className="flex flex-col overflow-hidden"
      style={{ height: "calc(100vh - 80px)" }}
    >
      <div className="shrink-0">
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
      </div>
      <Row gutter={16} className="mt-2 flex-1 overflow-hidden">
        {/* 累计 + 版本 + 声明 */}
        <Col xs={24} lg={16}>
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
                className="shadow-sm rounded-lg flex-1 flex flex-col"
                bodyStyle={{
                  padding: 0,
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                }}
              >
                <div
                  className="overflow-y-auto pt-2 pl-2"
                  style={{
                    maxHeight: "calc(100vh - 660px)",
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
        <Col xs={24} lg={8} className="h-full  flex flex-col">
          <Card
            title="收藏"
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
              }}
            >
              {collect.map((item) => (
                <RecordItem
                  key={item.id}
                  item={item}
                  deleting={deletingIds.includes(item.id)}
                  onDelete={(row) => {
                    setParams(row);
                    setOpen(true);
                  }}
                />
              ))}
            </div>
          </Card>
        </Col>
      </Row>
      <Modal
        title={<Text strong>确认删除</Text>}
        okText="确认删除"
        cancelText="取消"
        open={open}
        onOk={handleDelete}
        onCancel={() => setOpen(false)}
        maskClosable={false}
        width={500}
        okButtonProps={{
          danger: true,
          loading: deleting,
        }}
      >
        <Space
          direction="vertical"
          size="middle"
          align="center"
          style={{ width: "100%", padding: "16px 0" }}
        >
          <ExclamationCircleOutlined
            style={{ fontSize: "48px", color: "#ff4d4f" }}
          />

          <Text>您确定要删除当前{params.title}吗？</Text>

          <Text type="secondary">
            点击<Text strong>确认删除</Text>之后当前标题{params.title}
            将会被彻底删除
          </Text>
        </Space>
      </Modal>
    </div>
  );
}
