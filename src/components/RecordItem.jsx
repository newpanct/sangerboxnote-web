import { Spin } from "antd";
import { DeleteOutlined } from "@ant-design/icons";

/** 负责：一条收藏/历史记录的展示 */
export default function RecordItem({
  item,
  deleting,
  onDelete,
}) {
  const extractLastPart = (str) => {
    const parts = str.split("$&$");
    return parts[parts.length - 1];
  };

  const splitLastPipe = (str) => {
    if (!str) return ["", ""];
    const match = str.match(/^([\d.]+)(.*)$/);
    if (match) return [match[2], match[1]];
    return [str, ""];
  };

  const [firstPart, secondPart] = splitLastPipe(item.ifInfo || "");

  let ifsSpanContent = `<span>${item.journal || "未知期刊"}</span>`;

  if (!isNaN(Number(item.ifs))) {
    const v = Number(item.ifs);
    const color =
      v < 3 ? 0 :
      v < 5 ? 3 :
      v < 10 ? 5 : 10;

    ifsSpanContent += `
      <span class='ifs-color-${color}'>${secondPart}</span>
      <span class='ifs-color-${color}'>${firstPart}</span>
      <span class='sift-ifs'>${v}</span>
    `;
  } else if (item.ifs === "N/A") {
    ifsSpanContent += `
      <span class='ifs-color-n'>${secondPart}</span>
      <span class='ifs-color-n'>${firstPart}</span>
      <span class='sift-ifs'>-1</span>
    `;
  }

  if (item.jcr) {
    ifsSpanContent += `<span class='jcr-${item.jcr.toLowerCase()}'>${item.jcr}</span>`;
  }

  if (typeof item.zky === "string") {
    if (item.zky.includes("1区")) ifsSpanContent += `<span class='zky-q1'>${item.zky}</span>`;
    if (item.zky.includes("2区")) ifsSpanContent += `<span class='zky-q2'>${item.zky}</span>`;
    if (item.zky.includes("3区")) ifsSpanContent += `<span class='zky-q3'>${item.zky}</span>`;
    if (item.zky.includes("4区")) ifsSpanContent += `<span class='zky-q4'>${item.zky}</span>`;
  }

  if (item.alertInfo) {
    ifsSpanContent += `<span class='zky-warn-grey'>${extractLastPart(item.alertInfo)}</span>`;
  }

  return (
    <div className="all-record border-b-2">
      <a className="record-title" target="_blank" rel="noreferrer" href={item.url}>
        {item.title}
      </a>

      <div
        className="abbr-title"
        dangerouslySetInnerHTML={{ __html: ifsSpanContent }}
      />


      {item.remarks && (
        <div className="pmid-remarks"><strong className="font-blank !text-gray-950">标识:</strong> {item.remarks}</div>
      )}


      <div className="pmid-remarks">
        PMID: {item.pmid || "N/A"} | 时间: {item.time || "N/A"}
      </div>

      <div className="delete-zone">
        {deleting ? (
          <Spin size="small" />
        ) : (
          <DeleteOutlined
            className="delete-icon"
            onClick={() => onDelete(item)}
          />
        )}
      </div>
    </div>
  );
}
