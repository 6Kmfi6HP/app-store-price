# App Store Price React Migration Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** 将现有的单文件静态 HTML 页面迁移为基于模板创建的 React 项目，保留当前视觉风格，并增加 router 支持。

**Architecture:** 使用 Vite React 模板创建独立前端工程 `frontend/`，将原本 `index.html` 中的 Alpine.js 状态与 DOM 交互重构为 React 组件、hooks 和 React Router 路由。前端构建产物输出到 Spring Boot 的 `src/main/resources/static`，后端增加 SPA fallback，让刷新任意前端路由时仍能回到 React 入口页面。

**Tech Stack:** Vite React 模板、React 18、React Router、Axios、Tailwind CSS、Spring Boot 静态资源托管。

---

### Task 1: 勘察现有静态页面与接口

**Objective:** 明确页面状态、接口和资源文件，避免迁移时丢功能。

**Files:**
- Read: `src/main/resources/static/index.html`
- Read: `src/main/java/com/hypo/appstoreprice/controller/AppController.java`
- Read: `pom.xml`

**Step 1: 识别页面资源**
确认旧页面只依赖 `index.html`、`image.png`、`favicon.ico`。

**Step 2: 识别 API**
确认仍复用以下接口：
- `POST /app/getAreaList`
- `POST /app/getPopularSearchWordList`
- `POST /app/getAppList`
- `POST /app/getAppInfo`
- `POST /app/getAppInfoComparison`

**Step 3: 识别核心交互**
保留以下行为：
- 搜索应用
- 热门搜索词
- 选择地区
- 查看应用详情和跨区比价
- 深浅色模式
- 保持美观的 iOS 风格卡片布局

**Step 4: 验证现有结论**
运行代码检视并记录关键状态字段和接口依赖。

### Task 2: 使用模板创建 React 前端骨架

**Objective:** 不凭空搭项目，基于官方模板创建可维护的 React 工程。

**Files:**
- Create: `frontend/`
- Create/Modify: `frontend/package.json`
- Create/Modify: `frontend/vite.config.js` or `vite.config.ts`
- Create/Modify: `frontend/src/main.*`

**Step 1: 创建模板项目**
运行：
`npm create vite@latest frontend -- --template react`

**Step 2: 安装依赖**
安装：
- `react-router-dom`
- `axios`
- `tailwindcss`
- `@tailwindcss/vite`
- `flag-icons`

**Step 3: 配置构建输出**
让 Vite build 输出到：
`../src/main/resources/static`

**Step 4: 配置开发代理**
将 `/app` 代理到 Spring Boot 本地端口，避免前后端联调跨域。

### Task 3: 拆分样式与共享基础设施

**Objective:** 把原先内联样式与全局配置迁移为 React 项目可维护结构。

**Files:**
- Create: `frontend/src/styles/globals.css`
- Create: `frontend/src/lib/api.js`
- Create: `frontend/src/lib/theme.js`
- Create: `frontend/src/lib/format.js`
- Create: `frontend/src/assets/`（必要时）

**Step 1: 迁移 Tailwind 与全局 CSS**
保留：
- 玻璃态导航
- iOS 风格阴影
- 深色模式
- 自定义滚动条
- loading spinner

**Step 2: 封装 API client**
统一通过 axios 访问 `/app/*`。

**Step 3: 抽离主题逻辑**
保留 localStorage 的 `colorMode` 行为，并同步 `document.documentElement.dark`。

**Step 4: 抽离格式化函数**
例如价格格式化、区域映射等。

### Task 4: 实现 router 与页面结构

**Objective:** 把单页逻辑拆成带路由的 React 页面，仍保持原本体验。

**Files:**
- Create: `frontend/src/App.jsx`
- Create: `frontend/src/router.jsx`
- Create: `frontend/src/pages/HomePage.jsx`
- Create: `frontend/src/pages/AppDetailPage.jsx`
- Create: `frontend/src/pages/NotFoundPage.jsx`
- Create: `frontend/src/components/*`

**Step 1: 设计路由**
至少提供：
- `/` 首页搜索
- `/app/:appId` 应用详情页

**Step 2: 组件拆分**
建议拆分：
- `Header`
- `SearchBar`
- `PopularSearches`
- `SearchResults`
- `AppHeroCard`
- `ComparisonTable`
- `RegionPriceList`
- `ThemeToggle`

**Step 3: 保留视觉风格**
尽量沿用原页面的排版、颜色、圆角、卡片层次。

**Step 4: 使用路由承载详情状态**
选中应用后跳到 `/app/:appId`，而不是只在内存里保存选中结果。

### Task 5: 打通 Spring Boot 托管与刷新路由

**Objective:** 让 React Router 在生产环境可直接由 Spring Boot 托管。

**Files:**
- Modify: `src/main/java/...`（新增 SPA 路由转发 controller/config）
- Verify: `src/main/resources/static/index.html`

**Step 1: 增加前端路由 fallback**
对非 `/app/**` 且非静态资源请求转发到 `/index.html`。

**Step 2: 保留 API 路由**
确保 `/app/*` 继续命中原 REST controller。

**Step 3: 保留资源**
确认 favicon/logo 在 React build 后可访问。

### Task 6: 构建验证与运行说明

**Objective:** 确保迁移后的项目可运行、可构建、可继续开发。

**Files:**
- Modify: `README.md`
- Verify: `frontend/package.json`

**Step 1: 安装依赖并构建**
运行：
- `npm install`
- `npm run build`

**Step 2: 验证后端仍可打包**
运行：
- `mvn -q -DskipTests package`

**Step 3: 更新 README**
补充前端开发方式：
- React dev server
- Spring Boot API
- 生产 build 输出路径

**Step 4: 最终验证**
确认：
- 首页可搜索
- 详情页可刷新
- 深色模式可切换
- 构建成功
