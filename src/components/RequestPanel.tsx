import axios from "axios";
import { useState } from "react";
import { Alert, Button, Card, Flex, Typography } from "antd";
import { useRequestHistory } from "../stores/requestHistory";

export function RequestPanel() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState("");

  const recordRequest = useRequestHistory((state) => state.recordRequest);

  async function requestTest() {
    const startedAt = performance.now();
    setLoading(true);
    setResult(null);
    setError("");

    try {
      const { data } = await axios.get<unknown>("/api/test", {
        headers: { Accept: "text/plain, application/json" },
        timeout: 10000,
      });
      setResult(
        typeof data === "string" ? data : (JSON.stringify(data, null, 2) ?? ""),
      );
      recordRequest({ status: "success" }, startedAt);
    } catch (cause) {
      const status = axios.isAxiosError(cause)
        ? cause.response?.status
        : undefined;
      const reason = status
        ? `请求失败（HTTP ${status}）`
        : "请求失败，请检查后端是否可访问。";
      setError(reason);
      recordRequest({ status: "failure", reason }, startedAt);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card title="接口测试">
      <Flex vertical gap="middle" align="flex-start">
        <Button
          type="primary"
          loading={loading}
          disabled={loading}
          onClick={requestTest}
        >
          向后端发送请求
        </Button>
        <Flex vertical gap="small" role="status">
          <Typography.Text type="secondary">
            点击上方按钮后，后端返回的数据会显示在这里。
          </Typography.Text>
          {loading && <Typography.Text>正在等待后端响应…</Typography.Text>}
          {error && <Alert title={error} type="error" showIcon />}
          {result !== null && (
            <Typography.Text className="font-mono whitespace-pre-wrap wrap-anywhere">
              {result || "后端返回了空内容。"}
            </Typography.Text>
          )}
        </Flex>
      </Flex>
    </Card>
  );
}
