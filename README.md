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

- 网站：当前仅保存源码，暂不部署。私人仓库在现有 GitHub 套餐下无法启用 Pages。
- App：`.github/workflows/check-mobile.yml` 在 App 文件变更后安装依赖、运行 TypeScript 检查与 Expo Doctor。EAS 项目为 [`@zerofaustus/ripple-sdg16`](https://expo.dev/accounts/zerofaustus/projects/ripple-sdg16)，预览构建使用 `mobile/eas.json` 中的 `preview` 配置。

移动端 iOS 内部分发还需要 Apple Team 签名、测试 iPhone 设备注册和首次 EAS 构建。`mobile/.eas/workflows/preview-ios.yml` 已定义 `main` 推送后的自动构建；只有 Expo 项目关联本 GitHub 仓库且签名配置完成后才会触发。后续 JavaScript/图片更新可通过 EAS Update 的 `preview` 渠道发布，原生依赖变化仍需重新构建。不要将 Expo Go 的临时二维码当成正式发布链接。
