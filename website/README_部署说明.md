# Ripple Brand Website · V1.0

这是 Ripple 的完整品牌官网原型（不是只有调查问卷）。以此前选定的暖色 editorial / community 海报为参考制作，所有网站页面为独立 HTML 文件，无需构建工具。

## 网站结构

- `index.html` — **品牌首页**，包含品牌介绍、功能展示、三步流程、影响设计、组织合作、问卷入口、FAQ
- `explore.html` — **互动 APP 概念演示**，按议题和时长筛选 9 项样例任务，弹出操作指引，保存本地体验记录
- `impact.html` — **影响追踪理念**，展示本机的演示记录，区分行动记录、确认参与和真实成果
- `partners.html` — **组织合作介绍**，含 Netlify Forms 合作研究联系表
- `about.html` — **品牌故事与视觉系统**，包含品牌海报、色板、定位与原则
- `survey.html` — **23 道完整英文情境问卷**，保留之前的答题、进度、校验及 JSON 导出机制
- `privacy.html` — 本地储存、调查表单和原型状态说明
- `thank-you.html` — Netlify 合作表单成功页
- `css/style.css` — 全站响应式样式
- `js/site.js` — 原生 JavaScript 互动
- `assets/` — 图片、logo、favicon；素材已本地化，无外链依赖

## 快速本地预览

解压后，直接双击 `index.html` 即可查看主要页面。或者在文件夹中运行：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000`。本地环境下问卷与合作表单不会自动向服务器上传，任务体验记录只保存在当前浏览器中。

## 发布到 Netlify

1. 解压本 ZIP。
2. 登录 Netlify -> Add new project -> Deploy manually（名称可能因版本不同略有差异）。
3. **上传包含 `index.html` 的整个解压文件夹**，不要只上传 `survey.html`。ZIP 根目录已直接放置 `index.html`。
4. 部署完成后，先访问站点根路径，确认看到 Ripple 品牌首页，而不是调查问卷。
5. 打开 `/explore.html`、`/impact.html`、`/partners.html`、`/about.html` 和 `/survey.html`，检查导航和移动端显示。
6. 在 Netlify 的 Forms 设置中确认已启用 Forms、已检测到 `ripple-feature-survey` 与 `ripple-partner-enquiry` 两个表单。
7. 在部署后的 `*.netlify.app` 地址分别测试一份问卷及合作研究表单，并从 Netlify 后台核对实际 submissions，之后再公开分享链接。

### Netlify Forms 注意事项

- 通过 `netlify.app` 域名访问时，问卷支持向 Netlify Forms 发送数据；如果是本地预览，问卷仅提供 JSON 备份下载，不会虚构提交成功。
- 若将来使用 **Netlify 自定义域名**，需将 `survey.html` 文件开头 `<html lang="en">` 改为 `<html lang="en" data-force-netlify="true">`，前提是你已在 Netlify 上确认 Forms 正常启用，否则会触发无效提交。
- 合作研究表单只应在 Netlify Forms 配置并测试后用于真实联系。未经 Netlify 或其他后端配置的网站不具备实际数据收集能力。
- 收集真实个人数据前，团队需要自行完善隐私政策、数据保留与删除机制、处理责任人和联系方式，并确认相关课程研究要求。

## 演示与实际产品的边界

- 当前项目是创业课程概念网站，不是已经上线的 APP。
- `Explore` 中的 9 项内容是样例任务，不会自动发送邮件、报名活动或代表任何组织。`Mark as explored` 只表示在浏览器内体验了该功能。
- `Impact` 页面只统计此设备的本地演示交互；不展示或暗示真实用户数量、成效或组织合作。
- 面向组织的订阅功能仍是待验证商业假设，不是现已开放的收费服务。

## 品牌规范

主色：Forest Green `#2D4939`、Warm Cream `#FCF3EA`、Sage `#7C947C`、Terracotta `#C97A61`、Dusty Blue `#8498A7`。
标题使用系统 Georgia / Palatino 等衬线字体，正文使用 Segoe UI / Arial 等无衬线字体，不依赖外部字体服务。

## 后续改动建议

- 替换样例任务为经过核实并获得组织授权的真实活动。
- 确认实际开发和运营主体后，补充公开的联系方式、隐私政策及法律文件。
- 如果要加入真实注册、AI 推荐、多人协作或云端影响统计，需要后端、数据库、身份认证和人工审核流程；本版本尚未包含这些上线功能。

版本：2026-11-18 · Ripple Brand Website V1.0
