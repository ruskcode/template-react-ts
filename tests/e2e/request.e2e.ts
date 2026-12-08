import { expect, test } from "@playwright/test";

test("请求真实后端并显示最近一次请求结果", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/login$/);
  await page.getByLabel("用户名").fill("admin");
  await page.getByLabel("密码").fill("admin123");
  await page.getByRole("button", { name: "登录" }).click();
  await expect(page).toHaveURL(/\/home$/);
  await expect(page.getByText("暂无请求记录。")).toBeVisible();

  const requestButton = page.getByRole("button", {
    name: "你是谁",
    exact: true,
  });

  await requestButton.click();

  await expect(page.getByText(/^[0-9]+ ms$/)).toBeVisible();

  await testInfo.attach("请求结束后的页面", {
    body: await page.screenshot(),
    contentType: "image/png",
  });

  await expect(page.getByText("成功", { exact: true })).toBeVisible();
});
