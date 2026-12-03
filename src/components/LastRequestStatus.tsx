import { Card, Descriptions, Tag, Typography } from "antd";
import { useRequestHistory } from "../stores/requestHistory";

export function LastRequestStatus() {
  const lastRequest = useRequestHistory((state) => state.lastRequest);

  return (
    <Card title="最近一次请求">
      {lastRequest ? (
        <Descriptions
          column={1}
          size="small"
          items={[
            {
              key: "status",
              label: "结果",
              children:
                lastRequest.status === "success" ? (
                  <Tag color="success">成功</Tag>
                ) : (
                  <Tag color="error">失败</Tag>
                ),
            },
            {
              key: "completedAt",
              label: "完成时间",
              children: new Date(lastRequest.completedAt).toLocaleString(
                "zh-CN",
              ),
            },
            {
              key: "duration",
              label: "耗时",
              children: `${lastRequest.durationMs} ms`,
            },
            ...(lastRequest.status === "failure"
              ? [
                  {
                    key: "reason",
                    label: "失败原因",
                    children: lastRequest.reason,
                  },
                ]
              : []),
          ]}
        />
      ) : (
        <Typography.Text type="secondary">暂无请求记录。</Typography.Text>
      )}
    </Card>
  );
}
