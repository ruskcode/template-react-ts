import { expect, it } from "vitest";
import { requestTest } from "../src/api/backend";

it("后端接口响应200", async () => {
  const response = await requestTest("http://localhost:8080");

  expect(response.status).toBe(200);
}, 12000);
