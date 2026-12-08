import { Alert, Button, Form, Input } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router";

type LoginFields = {
  username: string;
  password: string;
};

export function LoginPage() {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  function handleLogin({ username, password }: LoginFields) {
    const account = username.trim();

    if (account === "admin" && password !== "admin123") {
      setError("管理员密码错误。");
      return;
    }

    sessionStorage.setItem(
      "template-role",
      account === "admin" ? "admin" : "user",
    );
    navigate("/home");
  }

  return (
    <div className="mx-auto w-full max-w-sm">
      <Form<LoginFields> layout="vertical" onFinish={handleLogin}>
        <Form.Item
          label="用户名"
          name="username"
          rules={[
            { required: true, whitespace: true, message: "请输入用户名。" },
          ]}
        >
          <Input autoComplete="username" />
        </Form.Item>
        <Form.Item
          label="密码"
          name="password"
          rules={[{ required: true, message: "请输入密码。" }]}
        >
          <Input.Password autoComplete="current-password" />
        </Form.Item>
        {error && <Alert className="mb-4" title={error} type="error" />}
        <Button type="primary" htmlType="submit" autoInsertSpace={false} block>
          登录
        </Button>
      </Form>
    </div>
  );
}
