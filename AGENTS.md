# 项目开发约定

本仓库是 React + TypeScript + Vite 前端模板。当前示例通过按钮请求后端，并在另一个组件中展示最近一次请求的结果。使用 npm 管理依赖，依赖有变动时同步提交 `package-lock.json`。

## 文件职责

- `src/main.tsx` 负责挂载 React 应用、启用 `StrictMode` 和加载全局样式。`src/App.tsx` 只导入和渲染应用入口组件。路由配置、页面布局、状态和业务逻辑写在对应组件中。
- 所有 React 组件（包括路由组件和页面组件）都放在 `src/components/`，应用入口 `src/App.tsx` 除外。React 组件使用 PascalCase 文件名与具名导出，事件处理函数沿用 `handleRequest` 一类的命名。
- 每个独立页面都在 `src/components/` 下使用单独的文件，即使只有一个按钮或一行文字。路由文件负责将路径映射到页面组件。
- 每个文件最多导出一个函数，React 函数组件也计入。React 页面组件的导出名必须与文件名（不含扩展名）一致。仅供文件内部使用的辅助函数保留在文件内。
- 当两个页面的布局、字段或交互流程差异较大时，优先为每个页面建立独立的文件，避免用复杂的条件分支把多个页面合在一起。
- 后端请求优先按业务模块放在 `src/api/` 下的独立文件中，封装成可导入的方法。前端页面和 Vitest 测试引用同一个方法，例如从 `src/api/backend.ts` 复用 `requestTest`。浏览器端使用相对路径 `/api/…`，开发时由 `vite.config.ts` 转发到 `http://localhost:8080`。需要直接连接后端的测试可给同一个方法传入 `baseURL`。
- `src/stores/` 放跨组件共享的 Zustand 状态和更新动作。

## 统一规则

- 仅在用户明确要求时才修改项目中的 `README.md`。
- 项目代码不使用 `throw` 主动抛出或重新抛出异常。
- 写 Promise 的 `.catch()` 时，错误参数省略 `: unknown` 类型标注。处理 Axios 请求失败时，直接生成失败结果，省略仅用于重新抛出错误的 `if (!isAxiosError(error))` 判断。
- 优先复用 `package.json` 中已声明的依赖。现有依赖无法满足需求时，说明需要新增的依赖名称、用途以及现有依赖无法满足需求的原因。
- 优先使用 TypeScript（`.ts` 或 `.tsx`），仅在工具或运行环境要求 JavaScript 时使用 JavaScript。
- 代码中避免显式标注 `any`。
- 优先复用 Ant Design 的按钮、卡片和状态提示组件。项目的所有自定义样式都使用 Tailwind CSS 工具类，在组件的 `className` 中应用。禁止在独立的 CSS 文件中编写自定义样式。`src/index.css` 只保留 `@import "tailwindcss";`，用于加载 Tailwind。
- 页面和组件布局优先使用 Flex。需要同时控制行与列、跨列或对齐多行列轨道时，如果 Flex 无法清晰实现所需布局，再使用 Grid。
- 每行代码尽量不超过 100 个字符，Prettier 使用 `printWidth: 100`。长 JSX 属性和 Tailwind `className` 在可以安全断开的地方换行。Tailwind 类名只在完整类名之间换行，单个不可拆分的类名或字符串可以超出行宽。
- 界面文案、代码注释、单元测试和端到端测试的描述统一使用简体中文，包括 `describe` 的分组标题和 `test`、`it` 的用例标题。

## Playwright 端到端测试

- 按用户在屏幕上看到的界面编写测试。先打开目标页面并确认可见的区域、按钮文案和表单标签，再按用户实际操作的顺序点击、输入和提交。
- 优先用 `getByRole` 配合可访问名称定位按钮等交互元素，用 `getByLabel` 定位表单字段，用 `getByText` 定位可见结果。遇到同名元素时，先用可辨识的区域或表单缩小范围。确实缺少稳定的界面语义时再考虑 `getByTestId`，避免依赖 CSS 类名、DOM 层级或屏幕坐标。
- 用自动重试的页面断言等待并验证用户可见的结果，例如 `toBeVisible()` 和 `toHaveText()`。例如，点击「你是谁」后，验证「最近一次请求」区域显示「成功」和耗时。避免固定等待，也避免仅凭接口返回 HTTP 200 判定界面流程通过。

## 本地检查

| 命令                  | 用途与运行条件                                                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `npm ci`              | 按锁文件安装依赖                                                                                                         |
| `npm run dev`         | 启动 Vite 开发服务器                                                                                                     |
| `npm run lint`        | 执行 ESLint 检查                                                                                                         |
| `npm run build`       | 执行 TypeScript 项目构建检查并生成 Vite 产物                                                                             |
| `npm run test:unit`   | 运行 Vitest。现有 `tests/backend.test.ts` 会直接请求真实后端，需先启动 `localhost:8080`，并确保 `GET /api/test` 返回 200 |
| `npm run test:e2e`    | 打开 Playwright UI 交互运行端到端测试，使用相同的服务前置条件                                                            |

改动涉及接口、共享请求状态或页面交互时，运行对应检查。若缺少后端或 Playwright 浏览器，交付时说明受影响的验证项。构建产物、依赖目录和 Playwright 输出遵循现有 `.gitignore`。
