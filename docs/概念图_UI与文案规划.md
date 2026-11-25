# Ripple 概念图 UI 与文案规划

参考：工作区 `概念图/` 的十张手机界面图。概念图是视觉方向，不代表真实功能或已核实的社区成果。

## 视觉基线

- 底色：暖奶油纸张；主色：深森林绿；辅助：鼠尾草绿；强调：陶土橘。
- 标题使用有温度的衬线字，正文保持清晰易读；卡片用浅色底、细边线与柔和圆角。
- 丘陵、树木、社区活动等手绘插画只承担情绪与引导作用；按钮、状态、数据与文案始终由原生组件绘制。
- 新生成的欢迎页底图存于 `mobile/assets/onboarding-community.png`，上半部分留白供标题与操作按钮使用。

## 页面与文案

| 页面 | 主要内容 | 建议文案 | 数据边界 |
| --- | --- | --- | --- |
| Welcome | 品牌、社区场景、开始按钮 | `Small actions create collective change.` / `Get started` | 不承诺真实成效 |
| 选择关注议题 | 六个议题卡片，可多选 | `What do you care about?` / `Choose what matters to you.` | 只用于本地演示推荐 |
| 时间预算 | 5、10、20、30+ 分钟与参与方式 | `How much time can you give each week?` | 明确是偏好，不是承诺 |
| Today | 每周行动、进度、继续探索 | `This week's actions` / `A few small steps you can take.` | 仅显示自我报告进度 |
| Explore | 搜索、议题/时间筛选、行动卡片 | `Explore actions` / `Find an action that fits your day.` | 机会未经核实，保持 Sample 标签 |
| Impact | 个人行动记录与自我报告 | `Your activity so far` | 不展示虚构的集体人数或树木数字 |
| Profile | 偏好、数据重置、说明 | `Your Ripple` | 当前数据仅保存在设备上 |

## 实施顺序

1. 保存并接入欢迎页底图，检查不同 iPhone 尺寸的裁切、文字对比度和安全区域。
2. 将色彩、圆角、标题、卡片统一为可复用样式。
3. 按页面顺序调整布局和文案；保持现有功能与演示数据声明。
4. 在 Expo Go 验证交互；完成 Apple 设备注册后生成 EAS 内测包。

生成底图提示词：竖版 9:16、暖奶油纸张、鼠尾草色丘陵、树木、小镇社区活动、下半部有人群、上半部大面积留白、手绘编辑插画、无文字、无 UI、无手机外框。
