import { useEffect, useMemo, useState } from "react";
import {
  getUserAllCollect,
  getUserAllHistory,
  collectJournal,
  delIndividual,
} from "../server/api";
import {
  Card,
  Input,
  List,
  Typography,
  Space,
  Tag,
  Spin,
  Empty,
  Divider,
  message,
  Modal,
} from "antd";
import {
  SearchOutlined,
  StarFilled,
  DeleteOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import RecordItem from "./RecordItem";

const { Text, Paragraph, Title } = Typography;

export default function AllRecord({ props, type = "page" }) {
  const [currentItems, setCurrentItems] = useState([]);
  const [params, setParams] = useState({});
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deletingIds, setDeletingIds] = useState([]);

  const apiMap = {
    collect: getUserAllCollect,
    history: getUserAllHistory,
  };
  const handleList = async () => {
    try {
      setLoading(true);
      const api = apiMap[props];
      const res = await api();
      if (res?.code === 200) {
        setCurrentItems(res.data || []);
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteApi = {
    collect: collectJournal,
    history: delIndividual,
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      setDeletingIds((prev) => [...prev, params.id]);
      const api = deleteApi[props];
      const payload =
        props === "history"
          ? { id: params.id } // 历史记录只要 id
          : {
              is: 0,
              id: params.id,
              title: params.title,
            };

      const res = await api(payload);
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
  const extractLastPart = (str) => {
    const parts = str.split("$&$");
    return parts[parts.length - 1];
  };

  const splitLastPipe = (str) => {
    if (!str) return ["", ""];

    // 用正则提取前面的数字和后面的文字
    const match = str.match(/^([\d.]+)(.*)$/);
    if (match) {
      return [match[2], match[1]]; // [ "38.6", "【2024最新】" ]
    }

    return [str, ""]; // 默认情况
  };

  useEffect(() => {
    handleList();
  }, []);

  /* 搜索过滤 */
  const filteredList = useMemo(() => {
    if (!keyword.trim()) return currentItems;
    return currentItems.filter((item) =>
      (item.remarks || "").toLowerCase().includes(keyword.toLowerCase())
    );
  }, [currentItems, keyword]);

  return (
    <div className="w-full flex justify-center">
      <div className="w-[1240px] max-w-[100%] px-2 sm:px-4 md:px-0 space-y-4 ">
        {type === "page" && (
          <Title level={2} className="flex items-center gap-2">
            {props === "collect" ? "文章收藏" : "历史记录"}
          </Title>
        )}
        {/* 顶部搜索栏 */}
        {props === "collect" && (
          <div className="sticky top-0 z-30">
            <Input
              allowClear
              prefix={<SearchOutlined />}
              placeholder="搜索标识信息"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              size="large"
            />
          </div>
        )}

        {/* 记录列表 */}
        <Card
          className="shadow-sm"
          styles={{
            body: {
              padding: 12,
            },
          }}
        >
          {loading ? (
            <div className="flex justify-center py-20">
              <Spin />
            </div>
          ) : filteredList.length === 0 ? (
            <Empty description="暂无记录" />
          ) : (
            filteredList.map((item) => (
              <RecordItem
                key={item.id}
                item={item}
                deleting={deletingIds.includes(item.id)}
                onDelete={(row) => {
                  setParams(row);
                  setOpen(true);
                }}
              />
            ))
          )}
        </Card>
      </div>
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
