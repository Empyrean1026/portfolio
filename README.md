# Portfolio — 个人作品集网站

用于申请日本 IT 企业和大学院展示的个人作品集网站。

## 功能

| 功能 | 说明 |
|------|------|
| 全屏欢迎页 | 粒子背景 + 打字机动画 |
| 关于我 | 自我介绍、基本信息 |
| 技能图谱 | 带动画的进度条技能展示 |
| 项目展示 | 卡片布局 + 详情弹窗 |
| 时间轴 | 学历、经历时间线展示 |
| 联系我 | 联系表单 + 社交链接 |
| 深色/浅色模式 | 一键切换，偏好自动保存 |
| 滚动动画 | 元素进入视口时淡入 |
| 响应式设计 | 电脑 / 平板 / 手机 自适应 |

## 目录结构

```
portfolio/
├── index.html        # 主页面（所有 HTML 结构）
├── css/
│   └── style.css     # 样式表（主题变量、布局、动画）
├── js/
│   └── main.js       # 交互脚本（粒子、打字机、弹窗等）
└── README.md         # 本文件
```

## 如何运行

### 本地直接打开

用浏览器直接打开 `index.html` 即可：

```bash
# macOS
open index.html

# 或者直接在 Finder 中双击 index.html
```

### 本地服务器（推荐，支持表单功能）

```bash
# 使用 Python 启动简易服务器
python3 -m http.server 8000

# 然后浏览器访问
# http://localhost:8000
```

### VS Code

1. 用 VS Code 打开项目文件夹
2. 安装 Live Server 插件
3. 右键 `index.html` → Open with Live Server

## 部署到 GitHub Pages

### 方法一：一键部署

1. 在 GitHub 上创建一个新仓库（例如 `yourname.github.io`）
2. 将项目文件推送到仓库：
   ```bash
   cd portfolio
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git push -u origin main
   ```
3. 进入仓库 Settings → Pages
4. Source 选择 "Deploy from a branch"
5. Branch 选择 `main`，目录选择 `/ (root)`
6. 点击 Save
7. 等待 1-2 分钟，你的网站将在 `https://你的用户名.github.io/仓库名/` 上线

### 方法二：使用 GitHub Action（自动部署）

在仓库根目录创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      pages: write
      id-token: write
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: "."
      - id: deployment
        uses: actions/deploy-pages@v4
```

## 自定义指南

### 修改个人信息

- **头像**：替换 `.avatar-placeholder` 为 `<img>` 标签
- **自我介绍**：修改 `#about` 段落的文字
- **社交链接**：修改 `#contact` 中的 href 值为你的真实链接
- **技能百分比**：修改 `.skill-progress` 上的 `data-progress` 属性

### 修改项目

编辑 `js/main.js` 中的 `projectsData` 数组：

```js
{
  title: "项目名",
  subtitle: "副标题",
  color: "linear-gradient(...)",  // 缩略图渐变色
  icon: "fa-xxx",                  // Font Awesome 图标
  description: "项目描述",
  tech: "使用技术",
  period: "开发期间",
  role: "你的角色",
  github: "GitHub 链接",
  demo: "演示链接",
}
```

### 修改打字机文字

编辑 `js/main.js` 中的 `typeStrings` 数组。

### 修改颜色主题

编辑 `css/style.css` 中的 `:root` 变量：

```css
--primary: #6366f1;   /* 主色 */
--accent: #f43f5e;    /* 强调色 */
```

## 技术栈

- **纯 HTML + CSS + JavaScript**（无框架依赖）
- **Font Awesome 6**（图标库，CDN 加载）
- **Canvas API**（粒子动画）
- **Intersection Observer**（滚动动画）
- **CSS 自定义属性**（主题切换）
- **localStorage**（主题偏好持久化）

## License

MIT
