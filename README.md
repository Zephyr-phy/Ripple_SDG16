# Ripple SDG16

Ripple 的官网与 Expo SDK 58 原生 App 源码。

| 路径 | 内容 |
| --- | --- |
| `website/` | 静态官网，入口为 `index.html` |
| `mobile/` | React Native / Expo Router App，使用本地演示任务与 AsyncStorage |
| `docs/` | 品牌风格说明 |

## 本地运行 App

```powershell
cd mobile
npm ci
npx expo start --tunnel
```

电脑的 Expo CLI 与 iPhone Expo Go 要登录同一 Expo 账户。Expo Go 的 SDK 必须与工程一致（当前 SDK 58）。本项目目前是研究与交互验证用的演示版本，任务不是实时或经核实的公益机会。

## 自动化

- 网站：`.github/workflows/deploy-website.yml` 在 `main` 的网站文件变更后部署 GitHub Pages。仓库须具备 Pages 使用资格且启用 GitHub Actions 发布源。
- App：`.github/workflows/check-mobile.yml` 在 App 文件变更后安装依赖、运行 TypeScript 检查与 Expo Doctor；这验证源码，不会生成 iOS 安装包或持续运行的 Expo Go Tunnel。

移动端如需无需电脑运行的分发版本，需要配置 EAS Build / EAS Update、Expo 发布凭据，以及 iOS 分发所需的 Apple 开发者资源。不要将 Expo Go 的临时二维码当成正式发布链接。
