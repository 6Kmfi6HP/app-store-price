# App Store Price Tracker
一个用于查询和比较不同地区 App Store 应用价格的 Spring Boot + React 应用。

## 项目简介
App Store Price Tracker 可以查询不同国家/地区 App Store 中应用的价格信息，支持多国货币查询、内购项目价格对比以及更现代的 React 前端交互体验。

## 功能特性
- 查询指定应用在不同国家/地区的名称、开发者、价格信息
- 支持多个国家/地区的价格查询（美国、中国、台湾、香港、日本、韩国、土耳其、尼日利亚、印度、巴基斯坦、巴西等）
- 内购项目价格查询
- 全球比价视图与分地区详情视图
- React Router 详情路由，支持页面刷新
- 深色 / 浅色 / 跟随系统主题切换
- 响应式设计，支持多终端访问
- 数据缓存机制，提高查询效率
- 支持 Docker 部署

## 技术栈
### 后端
- Java 21
- Spring Boot 4
- Maven

### 前端
- React
- Vite
- React Router
- Axios
- CSS（自定义 iOS 风格界面）

## 安装与部署
### Docker 部署（推荐）
```bash
docker run -d -p 8080:8080 ghcr.io/hypooo/app-store-price:latest
```

或使用 Docker Compose：
```bash
docker compose up -d
```

访问 `http://localhost:8080`

### 本地开发
1. 克隆项目
```bash
git clone https://github.com/hypooo/app-store-price.git
cd app-store-price
```

2. 安装前端依赖
```bash
cd frontend
npm install
```

3. 启动后端（新终端）
```bash
cd ..
mvn spring-boot:run
```

4. 启动前端开发服务器（再开一个终端）
```bash
cd frontend
npm run dev
```

5. 打开前端页面
- Vite 开发地址：`http://localhost:5173`
- Spring Boot API：`http://localhost:8080/app/*`

### 生产构建
前端构建产物会直接输出到 Spring Boot 静态资源目录：
```bash
cd frontend
npm run build
```

然后打包后端：
```bash
cd ..
mvn clean package
```

## API 接口
### 获取支持的地区列表
- `POST /app/getAreaList`

### 获取热门搜索词
- `POST /app/getPopularSearchWordList`

### 搜索应用列表
- `POST /app/getAppList`

### 获取应用详细信息
- `POST /app/getAppInfo`

### 获取应用比价信息
- `POST /app/getAppInfoComparison`

## 项目结构
```text
app-store-price/
├── frontend/                         # React 前端工程（Vite 模板创建）
├── src/
│   └── main/
│       ├── java/com/hypo/appstoreprice/
│       │   ├── controller/
│       │   ├── service/
│       │   ├── pojo/
│       │   ├── common/
│       │   └── handler/
│       └── resources/
│           ├── application.yml
│           └── static/              # React build 输出目录
├── Dockerfile
├── docker-compose.yml
├── pom.xml
└── README.md
```

## 注意事项
1. 本应用依赖 App Store 公开 API 和网页解析，如果 Apple 修改页面结构，可能需要更新解析逻辑。
2. 请遵守 Apple 服务条款，合理使用查询功能，避免过于频繁的请求。
3. 汇率数据使用实时转换，实际价格可能与 App Store 显示略有差异。
