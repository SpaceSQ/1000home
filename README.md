# 千家智建（1000home.com）全功能交互演示应用平台

本项目为 **千家智建（1000home.com）智慧建筑垂直大模型与空间智能体服务平台** 完整交互式演示工程，专为三位创始人（向总、冯总、鞠总）内部架构对齐、成都合作伙伴演示及成都市相关主管部门直观汇报打造。

## 一、 本地极速预览方式（无需安装外部依赖，毫秒级秒开）
- **直接双击运行**：使用 Chrome / Edge / Safari 打开 `public/index.html`，所有功能模块、三大行业方案在线生成、会员年费购买下单、项目需求对接及厂商/集成商在线提交响应书、用户与管理员后台、帮助中心均可完整交互体验。
- **本地静态服务预览**：运行 `npx serve public -l 3000` 后访问 `http://localhost:3000`。

## 二、 推送至 GitHub 远程仓库（SpaceSQ/1000home）与 Vercel 部署说明
1. 在 Cursor 中打开本地 `1000home` 仓库目录，先将历史智能家居旧文件移入归档分支备份，清理工作区旧文件（保留 `.git` 目录）。
2. 将本工程包内的 `public/`、`package.json`、`vercel.json`、`README.md` 复制到仓库根目录。
3. 在 Cursor 终端提交并推送到远程主分支（`git add . && git commit -m "feat: launch 1000home smart building AI platform demo" && git push origin main`），Vercel 将自动完成构建与域名更新。
