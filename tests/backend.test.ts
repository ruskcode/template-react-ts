import { describe, expect, it } from "vitest";
import { requestTest } from "../src/api/backend.ts";

describe("后端接口", () => {
  it("响应状态码为 200", async () => {
    const result = await requestTest("http://localhost:8080").catch((error) => ({
      status: error.response?.status,
    }));

    expect(result.status).toBe(200);
  }, 12000);
});
