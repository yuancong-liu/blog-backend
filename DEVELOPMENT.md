# 本地开发指南

## ✅ 问题已解决！

现在你可以在没有 Firebase 配置的情况下进行本地开发和测试。

## 🚀 快速开始

### 1. 启动开发服务器

```bash
# 启动本地开发服务器（自动使用 Mock 数据）
bun run dev
```

服务器启动后，你会看到：
- 🔧 Running in local development mode with mock data
- 🚀 Server running at http://localhost:3000
- 📝 Blog API available at http://localhost:3000/api/blog
- 📚 API Documentation at http://localhost:3000/docs

### 2. 测试 API

打开浏览器访问：
- **交互式文档**: http://localhost:3000/docs
- **健康检查**: http://localhost:3000/health
- **获取文章**: http://localhost:3000/api/blog/posts
- **搜索**: http://localhost:3000/api/blog/search?q=mdx

## 🎯 Mock 数据

系统包含了以下 Mock 数据：
- **3 篇示例文章**（2 篇已发布，1 篇草稿）
- **图片资源示例**
- **完整的分类和标签**
- **模拟的 MDX 内容**

### 示例 API 调用

```bash
# 获取所有已发布的文章
curl http://localhost:3000/api/blog/posts

# 获取单篇文章
curl http://localhost:3000/api/blog/posts/getting-started-with-mdx

# 搜索文章
curl http://localhost:3000/api/blog/search?q=firebase

# 获取草稿文章（需要指定 status）
curl "http://localhost:3000/api/blog/posts?status=draft"
```

## 🔧 配置模式

项目支持两种运行模式：

### 模式 1: 本地开发模式（当前）
- 环境变量：`USE_MOCK_DATA=true` 或 Firebase 配置为空
- 使用 Mock 数据和模拟服务
- 不需要 Firebase 配置
- 适合开发和测试 API

### 模式 2: Firebase 模式
- 配置真实的 Firebase 环境变量
- 连接到 Firestore 和 Firebase Storage
- 用于生产环境或需要真实数据的开发

## 🔄 切换到 Firebase 模式

如果后续想要使用真实的 Firebase：

1. **获取 Firebase 配置**：
   - 在 Firebase Console 创建项目
   - 生成 Service Account 密钥
   - 启用 Firestore 和 Storage

2. **更新 .env 文件**：
   ```env
   USE_MOCK_DATA=false
   FIREBASE_PROJECT_ID=your-project-id
   FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxx@your-project.iam.gserviceaccount.com
   FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   ```

3. **重启服务器**：
   ```bash
   bun run dev
   ```

## 📖 API 功能

### ✅ 已实现的功能
- 📝 **文章管理**: CRUD 操作，分页，过滤
- 🔍 **搜索功能**: 标题、摘要、标签搜索
- 📱 **MDX 处理**: 验证、预览、元数据提取
- 🖼️ **图片管理**: 上传、优化、多尺寸生成
- 📚 **API 文档**: 完整的 Swagger 文档
- ❤️ **健康检查**: 系统状态监控

### 🔧 开发工具
- **热重载**: 代码修改自动重启
- **类型安全**: 完整的 TypeScript 支持
- **代码质量**: ESLint + Prettier
- **Mock 数据**: 丰富的示例数据
- **交互式文档**: Swagger UI

## 🐛 调试

如果遇到问题：

1. **检查环境变量**：
   ```bash
   cat .env
   ```

2. **查看服务器日志**：
   服务器启动时会显示当前模式：
   - `🔧 Running in local development mode with mock data`
   - `🔥 Initializing Firebase...`

3. **测试健康检查**：
   ```bash
   curl http://localhost:3000/health
   ```

## 🎉 总结

现在你可以：
- ✅ 无需 Firebase 配置即可开发和测试
- ✅ 使用完整的 Mock 数据进行开发
- ✅ 通过 Swagger 文档测试所有 API
- ✅ 享受完整的开发体验

开始开发你的博客应用吧！🚀