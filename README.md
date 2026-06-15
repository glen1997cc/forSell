# App 产品展示页

酷炫的 App 产品落地页，适合上传到 GitHub 并通过 GitHub Pages 公开展示。支持图片、功能描述、截图轮播等模块。

## 本地启动

```bash
npm install
npm run dev
```

浏览器打开终端显示的地址（通常是 http://localhost:5173）。

## 构建预览

```bash
npm run build
npm run preview
```

## 自定义内容

编辑 `src/data/content.ts` 修改 App 名称、标语、功能介绍、截图列表等文案。

将你的截图放入 `public/screenshots/`，详见该目录下的 README。

## 部署到 GitHub Pages

1. 将项目推送到 GitHub 仓库
2. 仓库 Settings → Pages → Source 选择 **GitHub Actions**
3. 推送代码到 `main` 或 `master` 分支，Actions 会自动构建并部署

部署完成后访问：`https://<你的用户名>.github.io/<仓库名>/`
