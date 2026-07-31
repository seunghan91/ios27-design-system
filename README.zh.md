<h1 align="center">iOS 27 Design System</h1>

<p align="center">
  <strong>把 iOS 27 的 Liquid Glass 变成可直接复制使用的代码。</strong>
</p>

<p align="center">
  设计令牌、36 种组件规范、48 个页面配方，以 CSS 和 JS 形式提供。<br/>
  完全对应 Apple 在 WWDC 2026 的调整 — 透明度滑块、暗化边缘、多层应用图标。<br/>
  直接粘贴到 <strong>React、Svelte、Rails 或 Flutter</strong> 项目中。
</p>

<p align="center">
  <sub><strong>这是 Web 实现。</strong> 没有 SwiftUI 包 — 仓库中不含 <code>.swift</code> 文件。<br/>
  在 SwiftUI 中请将其作为颜色与尺寸的规范参考。</sub>
</p>

<p align="center">
  <a href="https://seunghan91.github.io/ios27-design-system/demo/">🔴 在线演示</a> ·
  <a href="./README.md">English</a> · <a href="./README.ko.md">한국어</a> · <a href="./README.ja.md">日本語</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/iOS_26-Liquid_Glass-007AFF?style=for-the-badge" alt="iOS 27" />
  <img src="https://img.shields.io/badge/框架-4个-34C759?style=for-the-badge" alt="4 frameworks" />
  <img src="https://img.shields.io/badge/组件-36个-FF9500?style=for-the-badge" alt="36 components" />
  <img src="https://img.shields.io/badge/页面-48个-FF2D55?style=for-the-badge" alt="48 pages" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT" />
</p>

---

## iOS 27 的变化

Liquid Glass 并未被取代 —— iOS 27 是一次可读性与控制权的调整。
详见 [docs/whats-new-in-ios27.md](./docs/whats-new-in-ios27.md)（英文）。

| 变化 | 说明 | 本仓库中 |
|---|---|---|
| **透明度滑块** | 系统级无级滑块（ultra clear ↔ fully tinted）取代二选一的 Reduce Transparency | `--ios27-glass-transparency` + 5 个预设 |
| **更强的扩散** | 复杂背景被归拢为平静的面 | 提高 frost 半径 |
| **暗色描边** | 将玻璃与其后内容分隔的暗色轮廓 | `--ios27-glass-edge-*` |
| **更亮的高光** | 读作落在边缘的光，而非整面的反光 | `--ios27-glass-specular-*` |
| **统一工具栏** | 内容滚动到顶栏下方时铺一条均匀的栏 | `.ios27-toolbar-uniform` |
| **侧边栏** | 通栏铺满，彩色图标回归 | `.ios27-sidebar` |
| **Prominent Tab** | 搜索仍为独立胶囊；该插槽被泛化，任意标签均可占用 | 组件规格 |
| **多层应用图标** | 玻璃层直接构建进图稿，移除陀螺仪微光 | `tokens/src/icons.json`, `.ios27-app-icon` |


## 为什么做这个项目

Apple 在 WWDC25 上发布了 **Liquid Glass** 和全新的设计语言。设计师拿到了 Figma 套件，**但开发者什么都没有。**

这个项目填补了这个空白。我们从[官方 Figma Community Kit](https://www.figma.com/community/file/1527721578857867021) 中提取了每一个令牌、每一个组件规格、每一个布局规则，并转化为可以在 **4 个框架**中**立即使用**的代码。

## 安装

```bash
# 设计令牌（CSS 变量、JS/TS、Dart）
npm install @ios27_design_system/tokens

# 框架专属包
npm install @ios27_design_system/svelte          # Svelte 5
npm install @ios27_design_system/rails           # Rails 8 + Hotwire
npm install @ios27_design_system/svelte-inertia  # Svelte 5 + Inertia.js

# 组件规格、页面方案（文档/AI 上下文用）
npm install @ios27_design_system/metadata
```

## 项目结构

```
ios27-design-system/                 # pnpm monorepo + Turborepo
├── packages/
│   ├── tokens/                      # @ios27_design_system/tokens
│   │   ├── src/                     # 源 JSON（5 个文件）
│   │   │   ├── colors.json          # 79 个变量 × 4 种模式
│   │   │   ├── typography.json      # 11 种样式 × 4 种变体 + Dynamic Type
│   │   │   ├── materials.json       # Liquid Glass + 背景材质
│   │   │   ├── spacing.json         # 8pt 网格、圆角、Safe Area
│   │   │   └── animations.json      # Spring 曲线、Liquid Glass 变形
│   │   ├── dist/                    # 构建产物（自动生成）
│   │   │   ├── css/                 # CSS 自定义属性
│   │   │   ├── index.js / .cjs     # JS/TS 模块
│   │   │   └── dart/                # Flutter Dart 类
│   │   └── build.js                 # 令牌转换管线
│   │
│   ├── svelte/                      # @ios27_design_system/svelte
│   ├── rails/                       # @ios27_design_system/rails
│   ├── svelte-inertia/              # @ios27_design_system/svelte-inertia
│   ├── flutter/                     # pub.dev: ios27_design
│   └── metadata/                    # @ios27_design_system/metadata
│       ├── components/specs/        # 36 个组件规格
│       ├── templates/               # 5 种布局组合模式
│       ├── sections/                # 5 个屏幕区域规格
│       └── pages/                   # 48 个页面方案（iPhone + iPad）
│
├── skills/                          # Claude Code / AI 技能
│   └── ios27-design.md              # 完整的令牌 + 组件参考
│
├── turbo.json                       # 构建编排
└── pnpm-workspace.yaml              # Monorepo 工作区
```

## 框架支持

| 包 | 框架 | 令牌 | 组件 | 状态 |
|---|------|------|------|------|
| `@ios27_design_system/tokens` | 通用 | JSON, CSS, JS/TS, Dart | — | `npm install @ios27_design_system/tokens` |
| `@ios27_design_system/svelte` | Svelte 5 | CSS Custom Properties | Runes mode | `npm install @ios27_design_system/svelte` |
| `@ios27_design_system/svelte-inertia` | Svelte 5 + Inertia.js | CSS Custom Properties | + Rails 布局 | `npm install @ios27_design_system/svelte-inertia` |
| `@ios27_design_system/rails` | Rails 8 + Hotwire | CSS + Stimulus | ERB 局部视图 | `npm install @ios27_design_system/rails` |
| `@ios27_design_system/metadata` | 通用 | — | 36 个规格 + 48 个页面 | `npm install @ios27_design_system/metadata` |
| `ios27_design` | Flutter 3.x | Dart 常量 | Material + Cupertino | pub.dev（即将推出） |

## 快速开始

### 设计令牌（任意框架）

```bash
npm install @ios27_design_system/tokens
```

```js
// ES Module — 导入令牌对象
import { colors, typography, materials } from '@ios27_design_system/tokens';

// CSS — 作为自定义属性导入
import '@ios27_design_system/tokens/css';              // 颜色
import '@ios27_design_system/tokens/css/typography';   // 字体排版类
import '@ios27_design_system/tokens/css/materials';    // Liquid Glass 工具类
import '@ios27_design_system/tokens/css/animations';   // Spring 曲线 + 持续时间

// 原始 JSON — 用于自定义构建管线
import colors from '@ios27_design_system/tokens/json/colors';
```

### Svelte 5

```bash
npm install @ios27_design_system/svelte
```

```svelte
<script>
  import '@ios27_design_system/svelte/tokens.css';
  import '@ios27_design_system/svelte/typography.css';
  import '@ios27_design_system/svelte/materials.css';
</script>

<button class="ios27-button ios27-liquid-glass-sm">完成</button>
```

### Flutter

```dart
// pubspec.yaml: ios27_design: ^1.0.0
import 'package:ios27_design/ios27_theme.dart';

MaterialApp(
  theme: iOS27Theme.light(),
  darkTheme: iOS27Theme.dark(),
);
```

### Rails 8

```erb
<%# Gemfile or importmap: pin "@ios27_design_system/rails" %>
<%= stylesheet_link_tag "ios27/tokens" %>
<%= render "shared/ios27/toolbar", title: "设置" %>
```

## 组件规格

每个组件规格包含：

| 项目 | 说明 |
|------|------|
| **尺寸** | 精确的 width、height、padding（pt 单位） |
| **变体** | 所有轴：Size × Style × State × Mode |
| **令牌映射** | 哪个颜色/字体令牌用在哪里 |
| **状态转换** | Default → Pressed → Disabled |
| **动画** | Spring 曲线、持续时间、缓动 |
| **无障碍** | 最小 44×44pt 触摸目标、对比度 |
| **框架备注** | 各框架实现提示 |

### 组件列表（共 36 个）

| 分类 | 组件 |
|------|------|
| **核心** | Tab Bar、Toolbar、Button（148 种变体）、List Row |
| **反馈** | Alert、Sheet、Notifications、Progress Indicators |
| **控件** | Segmented Control、Toggle、Slider、Stepper、Text Field、Picker、Search Field、Disclosure Controls |
| **导航** | Sidebar、Menu、Context Menu、Action Sheet、Popover |
| **数据** | Charts、Gauges、Rating Indicators、Labels |
| **系统** | Keyboard、Widget、App Icon、Face ID、Window、System UI |

## 页面方案

每个页面方案将一个完整的页面分解为其模板 + 组件的组合：

**iPhone（25 个页面）：** 主页信息流、设置、列表、Sheet 表单、Alert、通知、键盘、小组件、锁屏、控制中心等。

**iPad（23 个页面）：** Split View、侧边栏、Popover、多任务、窗口、Form Sheet 等。

## Liquid Glass

iOS 27 标志性的视觉特征。本设计系统包含完整的 Liquid Glass 规格：

```
Liquid Glass = 磨砂模糊 + 折射 + 深度阴影 + 光照角度

参数（从 Figma 变量提取）：
├── lightAngle: -45°
├── opacity: 60%
├── refraction: 100%
├── frostRadius: 7px（small）/ 12px（medium）/ 14px（large）
├── depth: 16
├── splay: 6
└── shadowBlur: 40px（图层）/ 80px（背景）
```

`animations.json` 包含 Liquid Glass 变形关键帧 — 移动时拉伸的"水滴"标签指示器动画：

```json
{
  "liquidGlass": {
    "tabIndicator": {
      "duration": 0.45,
      "spring": "snappy",
      "cssApprox": "cubic-bezier(0.34, 1.56, 0.64, 1.0)"
    }
  }
}
```

## 数据来源

iOS 27 的变化依据 WWDC 2026 的发布与 Apple 开发者资料。继承的数值来自 [ios26-design-system](https://github.com/seunghan91/ios26-design-system)，其出处为官方 **iOS & iPadOS 26 Figma Community Kit**。

> **尚未与 Apple 官方 iOS 27 套件核对。** Apple 已于 2026-06-23 发布 iOS 27 / iPadOS 27 的 Figma 与 Sketch 官方设计套件（Figma 文件 [1651309003795292092](https://www.figma.com/community/file/1651309003795292092/ios-and-ipados-27)，最后更新 2026-07-24）。Apple 称其为**全面重构**：Liquid Glass、布局、侧边栏颜色、scroll edge effect，并调整命名以对齐代码。本仓库的数值尚未从该套件导出，而是在 iOS 26 套件值之上叠加 WWDC 2026 所述方向的近似。

> **关于来源与授权。** Apple 在 developer.apple.com/design/resources 以 Apple 授权提供官方的 iOS & iPadOS 26 UI 套件（Figma 文件 `1527721578857867021`）及设计资源。本项目是一个独立的、采用 MIT 授权的重新实现，仅引用 Apple 的*公开数值*（颜色、尺寸、规范），并不重新分发 Apple 的专有素材、符号或套件文件。

- **Figma Community Kit**: [iOS & iPadOS 26](https://www.figma.com/community/file/1527721578857867021)
- **Figma File Key**: `pDmGXdYu2k8xlf1SQoU9PW`（Figma API / MCP 访问用）
- **提取方式**: Figma MCP + 手动验证
- **模式**: Light、Dark、Increased Contrast Light、Increased Contrast Dark

## 架构

遵循 **Atomic Design** 方法论：

```
Tokens（原子）→ Components（分子）→ Templates（有机体）→ Sections → Pages
```

每一层引用下一层。组件规格引用令牌值，模板组合组件，页面使用模板。

## AI / Vibe 编程集成

本设计系统附带 **Claude Code 技能**，可为 AI 编程助手提供完整的 iOS 27 令牌、组件尺寸、动画参数和布局模式知识。

### 安装技能

```bash
# 下载并安装
curl -LO https://github.com/seunghan91/ios27-design-system/raw/main/skills/ios27-design.skill
claude install-skill ios27-design.skill
```

或手动复制技能文件夹：

```bash
git clone https://github.com/seunghan91/ios27-design-system.git
cp -r ios27-design-system/skills/ios27-design ~/.claude/skills/
```

### 技能提供内容

| 文件 | 内容 |
|------|------|
| `SKILL.md` | 令牌速查、组件尺寸、Liquid Glass 参数、动画曲线 |
| `references/tokens.md` | 完整的 79 色 × 4 模式令牌表 |
| `references/components.md` | 36 个组件规格（高度、圆角、内边距、变体） |
| `references/layouts.md` | 5 个模板 + 48 个页面方案摘要 |
| `references/frameworks.md` | Svelte 5、Rails 8、Flutter、Inertia.js 代码示例 |
| `references/sf-symbols.md` | SF Symbols 目录、字重、渲染模式 |
| `references/accessibility.md` | WCAG 目标、Dynamic Type、对比度、触摸目标 |
| `references/liquid-glass-api.md` | Liquid Glass 原生 API（SwiftUI `glassEffect`、UIKit） |

技能在检测到 iOS 27、Liquid Glass 或 `@ios27_design_system/*` 导入时自动激活。

### 其他 AI 工具

技能文件是纯 Markdown — 同样可以作为 **Cursor Rules**、**Windsurf**、**GitHub Copilot** 或其他 AI 编程助手的上下文：

```bash
# Cursor — 复制为 .cursorrules
cp skills/ios27-design/SKILL.md .cursorrules

# 任意 AI 工具 — 将技能文件夹作为上下文引用
```

## 贡献

欢迎贡献！需要帮助的领域：

- **新框架**: React Native、SwiftUI 封装、Jetpack Compose、Angular
- **暗色模式改进**: IC（高对比度）模式验证
- **无障碍审计**: WCAG AAA 合规检查
- **动画演示**: 各框架的 Liquid Glass 实时演示
- **更多页面**: 真实应用页面方案

提交大型 PR 之前，请先开 issue 讨论。

## 路线图

- [x] npm monorepo（`@ios27_design_system/tokens`、`@ios27_design_system/svelte`、`@ios27_design_system/rails`、...）
- [x] 令牌构建管线（JSON → CSS / JS / Dart）
- [x] Claude Code AI 技能
- [x] GitHub Actions CI/CD
- [ ] pub.dev Dart 包
- [x] [带暗色模式切换的在线演示](https://seunghan91.github.io/ios27-design-system/demo/)
- [ ] Storybook / Histoire 组件展示
- [ ] 交互式 Liquid Glass 演练场
- [ ] React Native 实现
- [ ] SwiftUI 封装组件
- [ ] 设计系统查询 MCP 服务器

## 许可证

MIT License。详见 [LICENSE](./LICENSE)。

设计令牌源自 Apple 公开的 Figma Community Kit。Apple、iOS、iPadOS、Liquid Glass 是 Apple Inc. 的商标。

---

<p align="center">
  <a href="https://dcode-labs.com">Dcode Labs</a> 出品<br/>
  <sub>如果对你有帮助，点个 Star 让更多人发现这个项目。</sub>
</p>
