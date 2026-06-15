# Android APK 下载目录

将你的安装包放到此目录，**默认文件名**：

```
public/downloads/app.apk
```

推送到 GitHub 并部署 Pages 后，网页上的「下载 Android App」按钮会指向该文件。

## 自定义文件名

若 APK 不叫 `app.apk`，请同步修改 `src/data/content.ts` 中的：

- `androidApp.fileName` — 与此处文件名一致
- `androidApp.downloadName` — 用户下载后保存的名称

## 注意

- GitHub 单文件建议不超过 **100MB**；更大文件可用 [Git LFS](https://git-lfs.github.com/) 或外链网盘（再在 `content.ts` 里把下载链接改成完整 URL）。
- 提交前确认 `app.apk` 已加入 git（勿写入 `.gitignore`）。
