# React + TypeScript + Vite

## 核心依赖
`vite` 
- 开发服务器 热更新  
- 点击package.json的dev命令本地启动项目  
---
`react` 
- 前端框架 组件内响应式更新  
- 使用jsx语法写页面并响应式更新  

`tailwind` 
- 简化css  
- css不需要单独分文件写  

`antd` 
- ui框架  
- 页面上展示现成的卡片|按钮|标签|灰色文字  
---
`axios` 
- 向后端发送请求  

`zustand` 
- 跨组件状态同步  
- 在a文件发送请求并记录失败原因, 在b文件展示失败原因  
---
`ts` 
- 类型检查  
- zustand文件定义了失败消息的数据结构, 调用recordRequest不填充reason属性会报错, 调用lastRequest时知道一定有reason属性  

`eslint` 
- 语法检查  
- 安装插件后, 把usestate写在if里会飘红  

`prettier` 
- 代码格式化  
- 安装插件后, command+s保存时能自动格式化  
---
`vitest` 
- 单元测试  
- 点击test.ts文件的运行按钮运行单个接口测试
- 点击package.json的test:unit命令运行全部接口测试

`playwright` 
- 端到端测试  
- 点击e2e.ts文件的运行按钮可以后台运行端到端测试
- 点击package.json的test:e2e命令运行playwright浏览器, 然后可以可视化端到端测试    
