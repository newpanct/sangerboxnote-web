
import { useEffect, useMemo, useState } from "react";
import { getUserAllHistory } from "../server/api";
import { Card, Input, List, Typography, Space, Tag, Spin, Empty,Popconfirm } from "antd";
import { SearchOutlined, StarFilled, DeleteOutlined } from "@ant-design/icons";

const { Text, Paragraph } = Typography;

export default function IndividualPage() {
  const [currentItems, setCurrentItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [deletingIds, setDeletingIds] = useState([]);

  const handleList = async () => {
    try {
      setLoading(true);
      const res = await getUserAllHistory();
      if (res?.code === 200) {
        setCurrentItems(res.data || []);
      }
    } finally {
      setLoading(false);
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

  /** 搜索过滤 */
  const filteredList = useMemo(() => {
    if (!keyword.trim()) return currentItems;
    return currentItems.filter((item) =>
      (currentItems.remarks || "").toLowerCase().includes(keyword.toLowerCase())
    );
  }, [currentItems, keyword]);

  return (
    <div className="w-full flex justify-center">
      <div className="w-[1240px] max-w-[95%] px-2 sm:px-4 md:px-0 space-y-4">
        {/* 顶部搜索栏 */}
        <Card className="shadow-sm">
          <Input
            allowClear
            prefix={<SearchOutlined />}
            placeholder="搜索收藏备注"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            size="large"
            className="rounded-xl"
          />
        </Card>

        {/* 收藏列表 */}
        <Card className="shadow-sm">
          {loading ? (
            <div className="flex justify-center py-20">
              <Spin />
            </div>
          ) : filteredList.length === 0 ? (
            <Empty description="暂无收藏记录" />
          ) : (
            currentItems.map((item) => {
                
            const [firstPart, secondPart] = splitLastPipe(item.ifInfo || "");
            let ifsSpanContent = `
                <span>
                ${item.journal || "未知期刊"}
                </span>
                <br/>
            `;

            if (
              typeof item.ifs === "number" ||
              (typeof item.ifs === "string" && !isNaN(Number(item.ifs)))
            ) {
              const ifsValue = Number(item.ifs);
              if (0 <= ifsValue && ifsValue < 3) {
                ifsSpanContent += `
              <span class='ifs-color-0'>${secondPart}</span>
              <span class='ifs-color-0'>${firstPart}</span>
              <br/>
              <span class='sift-ifs'>${ifsValue}</span>
            `;
              } else if (3 <= ifsValue && ifsValue < 5) {
                ifsSpanContent += `
              <span class='ifs-color-3'>${secondPart}</span>
              <span class='ifs-color-3'>${firstPart}</span>
              <br/>
              <span class='sift-ifs'>${ifsValue}</span>
            `;
              } else if (5 <= ifsValue && ifsValue < 10) {
                ifsSpanContent += `
              <span class='ifs-color-5'>${secondPart}</span>
              <span class='ifs-color-5'>${firstPart}</span>
              <br/>
              <span class='sift-ifs'>${ifsValue}</span>
            `;
              } else if (10 <= ifsValue) {
                ifsSpanContent += `
              <span class='ifs-color-10'>${secondPart}</span>
              <span class='ifs-color-10'>${firstPart}</span>
              <br/>
              <span class='sift-ifs'>${ifsValue}</span>
            `;
              }
            } else if (item.ifs === "N/A") {
              ifsSpanContent += `
            <span class='ifs-color-n'>${secondPart}</span>
            <span class='ifs-color-n'>${firstPart}</span>
            <br/>
            <span class='sift-ifs'>-1</span>
          `;
            }

            if (item.jcr != undefined && "Q1" === item.jcr) {
              ifsSpanContent += `
          <span class='jcr-q1' >${item.jcr}
          </span>
        `;
            } else if (item.jcr != undefined && "Q2" === item.jcr) {
              ifsSpanContent += `
        <span class='jcr-q2' >${item.jcr}
        </span>
        `;
            } else if (item.jcr != undefined && "Q3" === item.jcr) {
              ifsSpanContent += `
        <span class='jcr-q3' >${item.jcr}
        </span>
        `;
            } else if (item.jcr != undefined && "Q4" === item.jcr) {
              ifsSpanContent += `
        <span class='jcr-q4' >${item.jcr}
        </span>
        `;
            }

            if (typeof item.zky === "string" && item.zky.includes("1区")) {
              ifsSpanContent += `<span class='zky-q1'> ${item.zky}</span><br/>`;
            } else if (
              typeof item.zky === "string" &&
              item.zky.includes("2区")
            ) {
              ifsSpanContent += `<span class='zky-q2'> ${item.zky}</span><br/>`;
            } else if (
              typeof item.zky === "string" &&
              item.zky.includes("3区")
            ) {
              ifsSpanContent += `<span class='zky-q3'> ${item.zky}</span><br/>`;
            } else if (
              typeof item.zky === "string" &&
              item.zky.includes("4区")
            ) {
              ifsSpanContent += `<span class='zky-q4'> ${item.zky}</span><br/>`;
            } else {
              ifsSpanContent += "";
            }

            if (item.alertInfo !== undefined && item.alertInfo !== "") {
              let newAlertInfo = extractLastPart(item.alertInfo);
              ifsSpanContent += `<span class='zky-warn-grey'> ${newAlertInfo}</span>`;
            }
            return (
                <div className="mb-2 all-record" key={item.id}>
                <a className="record-title" target="_blank" href={item.url}>
                  {item.title}
                </a>
                <div
                  className="abbr-title"
                  dangerouslySetInnerHTML={{ __html: ifsSpanContent }}
                />
                <div className="pmid-remarks">
                  PMID: {item.pmid || "N/A"} | 时间: {item.time || "N/A"}
                </div>
                {item.remarks && (
                  <div className="pmid-remarks">备注: {item.remarks}</div>
                )}
                <div className="delete-zone">
                  {deletingIds.includes(item.id) ? (
                    <Spin size="small" /> // 也可以换成 <Spin size="small" />
                  ) : (
                    <Popconfirm
                      title="确定删除记录"
                      description={`删除记录 ${item.title} 之后不可恢复`}
                    //   onConfirm={() => handleDelete(item)}
                      okText="确定"
                      cancelText="取消"
                    >
                      <DeleteOutlined className="delete-icon" />
                    </Popconfirm>
                  )}
                </div>

                </div>
                    )
             })
          )}
        </Card>
      </div>
    </div>
  );
}
