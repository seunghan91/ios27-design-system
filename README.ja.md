<h1 align="center">iOS 27 Design System</h1>

<p align="center">
  <strong>iOS 27のLiquid Glassを、コピーしてすぐ使えるコードにしました。</strong>
</p>

<p align="center">
  デザイントークン、36種のコンポーネント仕様、48ページのレシピをCSSとJSで提供。<br/>
  WWDC 2026でAppleが調整したとおり — 透明度スライダー、暗いエッジ、多層アプリアイコン。<br/>
  <strong>React・Svelte・Rails・Flutter</strong> に貼り付けるだけです。
</p>

<p align="center">
  <sub><strong>ウェブ実装です。</strong> SwiftUIパッケージはありません — リポジトリに <code>.swift</code> ファイルは含まれていません。<br/>
  SwiftUIでは色とサイズの仕様リファレンスとしてご利用ください。</sub>
</p>

<p align="center">
  <a href="https://seunghan91.github.io/ios27-design-system/demo/">🔴 ライブデモ</a> ·
  <a href="./README.md">English</a> · <a href="./README.ko.md">한국어</a> · <a href="./README.zh.md">中文</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/iOS_26-Liquid_Glass-007AFF?style=for-the-badge" alt="iOS 27" />
  <img src="https://img.shields.io/badge/フレームワーク-4種-34C759?style=for-the-badge" alt="4 frameworks" />
  <img src="https://img.shields.io/badge/コンポーネント-36個-FF9500?style=for-the-badge" alt="36 components" />
  <img src="https://img.shields.io/badge/ページ-48個-FF2D55?style=for-the-badge" alt="48 pages" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT" />
</p>

---

## iOS 27 の変更点

Liquid Glass は置き換えられていません。iOS 27 は可読性と制御の見直しです。
詳細は [docs/whats-new-in-ios27.md](./docs/whats-new-in-ios27.md)（英語）。

| 変更 | 内容 | このリポジトリでは |
|---|---|---|
| **透明度スライダー** | ultra clear ↔ fully tinted の無段階システムスライダーが、二択の Reduce Transparency を置き換え | `--ios27-glass-transparency` + プリセット5種 |
| **拡散の強化** | 複雑な背景が落ち着いた面にまとまる | frost 半径を引き上げ |
| **暗いエッジ** | ガラスと背後のコンテンツを分ける暗い輪郭 | `--ios27-glass-edge-*` |
| **明るいスペキュラ** | 面の光沢ではなく、縁に乗る光として見える | `--ios27-glass-specular-*` |
| **ユニフォームツールバー** | 上部バーの下にスクロールすると均一なバーが敷かれる | `.ios27-toolbar-uniform` |
| **サイドバー** | edge-to-edge、カラーアイコンが復帰 | `.ios27-sidebar` |
| **Prominent Tab** | 検索は分離カプセルのまま。そのスロットを任意のタブにも使えるよう一般化 | コンポーネント仕様 |
| **多層アプリアイコン** | アートワーク自体にガラス層を多層化、ジャイロ連動のシマーは削除 | `tokens/src/icons.json`, `.ios27-app-icon` |


## なぜ作ったのか

AppleはWWDC25で**Liquid Glass**と全く新しいデザイン言語を発表しました。デザイナーにはFigmaキットが提供されましたが、**開発者には何も提供されませんでした。**

このプロジェクトはそのギャップを埋めます。すべてのトークン、すべてのコンポーネント仕様、すべてのレイアウトルールを[公式Figma Community Kit](https://www.figma.com/community/file/1527721578857867021)から抽出し、**4つのフレームワーク**で**今すぐ**使えるコードに変換しました。

## インストール

```bash
# デザイントークン（CSS変数、JS/TS、Dart）
npm install @ios27_design_system/tokens

# フレームワーク別パッケージ
npm install @ios27_design_system/svelte          # Svelte 5
npm install @ios27_design_system/rails           # Rails 8 + Hotwire
npm install @ios27_design_system/svelte-inertia  # Svelte 5 + Inertia.js

# コンポーネント仕様、ページレシピ（ドキュメント/AIコンテキスト用）
npm install @ios27_design_system/metadata
```

## プロジェクト構成

```
ios27-design-system/                 # pnpmモノレポ + Turborepo
├── packages/
│   ├── tokens/                      # @ios27_design_system/tokens
│   │   ├── src/                     # ソースJSON（5ファイル）
│   │   │   ├── colors.json          # 79変数 × 4モード
│   │   │   ├── typography.json      # 11スタイル × 4バリアント + Dynamic Type
│   │   │   ├── materials.json       # Liquid Glass + Background Materials
│   │   │   ├── spacing.json         # 8ptグリッド、角丸、Safe Area
│   │   │   └── animations.json      # Springカーブ、Liquid Glassモーフィング
│   │   ├── dist/                    # ビルド出力（自動生成）
│   │   │   ├── css/                 # CSSカスタムプロパティ
│   │   │   ├── index.js / .cjs     # JS/TSモジュール
│   │   │   └── dart/                # Flutter Dartクラス
│   │   └── build.js                 # トークン変換パイプライン
│   │
│   ├── svelte/                      # @ios27_design_system/svelte
│   ├── rails/                       # @ios27_design_system/rails
│   ├── svelte-inertia/              # @ios27_design_system/svelte-inertia
│   ├── flutter/                     # pub.dev: ios27_design
│   └── metadata/                    # @ios27_design_system/metadata
│       ├── components/specs/        # 36コンポーネント仕様
│       ├── templates/               # 5つのレイアウト構成パターン
│       ├── sections/                # 5つの画面領域仕様
│       └── pages/                   # 48ページレシピ（iPhone + iPad）
│
├── skills/                          # Claude Code / AIスキル
│   └── ios27-design.md              # トークン + コンポーネント完全リファレンス
│
├── turbo.json                       # ビルドオーケストレーション
└── pnpm-workspace.yaml              # モノレポワークスペース
```

## フレームワークサポート

| パッケージ | フレームワーク | トークン | コンポーネント | ステータス |
|-----------|--------------|---------|-------------|----------|
| `@ios27_design_system/tokens` | すべて | JSON, CSS, JS/TS, Dart | — | `npm install @ios27_design_system/tokens` |
| `@ios27_design_system/svelte` | Svelte 5 | CSS Custom Properties | Runesモード | `npm install @ios27_design_system/svelte` |
| `@ios27_design_system/svelte-inertia` | Svelte 5 + Inertia.js | CSS Custom Properties | + Railsレイアウト | `npm install @ios27_design_system/svelte-inertia` |
| `@ios27_design_system/rails` | Rails 8 + Hotwire | CSS + Stimulus | ERBパーシャル | `npm install @ios27_design_system/rails` |
| `@ios27_design_system/metadata` | すべて | — | 36仕様 + 48ページ | `npm install @ios27_design_system/metadata` |
| `ios27_design` | Flutter 3.x | Dart定数 | Material + Cupertino | pub.dev（近日公開） |

## クイックスタート

### トークン（任意のフレームワーク）

```bash
npm install @ios27_design_system/tokens
```

```js
// ESモジュール — トークンオブジェクトをインポート
import { colors, typography, materials } from '@ios27_design_system/tokens';

// CSS — カスタムプロパティとしてインポート
import '@ios27_design_system/tokens/css';              // カラー
import '@ios27_design_system/tokens/css/typography';   // タイポグラフィクラス
import '@ios27_design_system/tokens/css/materials';    // Liquid Glassユーティリティ
import '@ios27_design_system/tokens/css/animations';   // Springカーブ + デュレーション

// Raw JSON — カスタムビルドパイプライン用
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

<button class="ios27-button ios27-liquid-glass-sm">完了</button>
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
<%# GemfileまたはImportmap: pin "@ios27_design_system/rails" %>
<%= stylesheet_link_tag "ios27/tokens" %>
<%= render "shared/ios27/toolbar", title: "設定" %>
```

## コンポーネント仕様

各コンポーネント仕様に含まれる項目：

| 項目 | 説明 |
|------|------|
| **寸法** | 正確なwidth、height、padding（pt単位） |
| **バリアント** | 全軸：Size × Style × State × Mode |
| **トークンマッピング** | どのカラー/タイポグラフィトークンがどこに使われるか |
| **状態遷移** | Default → Pressed → Disabled |
| **アニメーション** | Springカーブ、デュレーション、イージング |
| **アクセシビリティ** | 最小44×44ptタッチターゲット、コントラスト比 |
| **フレームワーク別ノート** | 各フレームワーク実装ヒント |

### コンポーネント一覧（全36個）

| 分類 | コンポーネント |
|------|-------------|
| **コア** | Tab Bar、Toolbar、Button（148バリアント）、List Row |
| **フィードバック** | Alert、Sheet、Notifications、Progress Indicators |
| **コントロール** | Segmented Control、Toggle、Slider、Stepper、Text Field、Picker、Search Field、Disclosure Controls |
| **ナビゲーション** | Sidebar、Menu、Context Menu、Action Sheet、Popover |
| **データ** | Charts、Gauges、Rating Indicators、Labels |
| **システム** | Keyboard、Widget、App Icon、Face ID、Window、System UI |

## ページレシピ

各ページレシピは、完成画面をテンプレート + コンポーネントに分解します：

**iPhone（25画面）:** ホームフィード、設定、リスト、Sheetフォーム、Alert、通知、キーボード、ウィジェット、ロック画面、コントロールセンターなど。

**iPad（23画面）:** Split View、サイドバー、Popover、マルチタスキング、ウィンドウ、Form Sheetなど。

## Liquid Glass

iOS 27を定義する視覚的特徴です。このデザインシステムは完全なLiquid Glass仕様を含みます：

```
Liquid Glass = Frosted blur + Refraction + Depth shadow + Light angle

パラメータ（Figma変数から抽出）：
├── lightAngle: -45°
├── opacity: 60%
├── refraction: 100%
├── frostRadius: 7px（small）/ 12px（medium）/ 14px（large）
├── depth: 16
├── splay: 6
└── shadowBlur: 40px（レイヤー）/ 80px（背景）
```

`animations.json`にはLiquid Glassモーフィングキーフレームが含まれています — 移動中に伸びる「水滴」タブインジケーターアニメーション：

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

## ソース

iOS 27 の変更点は WWDC 2026 の発表と Apple 開発者向け資料に基づきます。継承した値は [ios26-design-system](https://github.com/seunghan91/ios26-design-system) 由来で、その出典は公式の **iOS & iPadOS 26 Figma Community Kit** です。

> **Apple 公式の iOS 27 キットとはまだ突き合わせていません。** Apple は 2026-06-23 に iOS 27 / iPadOS 27 の Figma・Sketch 公式デザインキットを公開しました（Figma ファイル [1651309003795292092](https://www.figma.com/community/file/1651309003795292092/ios-and-ipados-27)、最終更新 2026-07-24）。Apple は Liquid Glass・レイアウト・サイドバーカラー・scroll edge effect の**全面刷新**と、コードに合わせた命名変更だと説明しています。本リポジトリの数値はまだそのキットから導出したものではなく、iOS 26 キットの値に WWDC 2026 で示された方向を反映した近似値です。

> **ソースとライセンスについて。** Appleは公式のiOS & iPadOS 26 UIキット（Figmaファイル `1527721578857867021`）とデザインリソースをdeveloper.apple.com/design/resourcesにてAppleのライセンスで提供しています。本プロジェクトはAppleの*公開された値*（カラー、メトリクス、ガイドライン）を参照する独立したMITライセンスの再実装であり、Appleの専有アセット・シンボル・キットファイルを再配布するものではありません。

- **Figma Community Kit**: [iOS & iPadOS 26](https://www.figma.com/community/file/1527721578857867021)
- **Figma File Key**: `pDmGXdYu2k8xlf1SQoU9PW`（Figma API / MCPアクセス用）
- **抽出方法**: Figma MCP + 手動検証
- **モード**: Light、Dark、Increased Contrast Light、Increased Contrast Dark

## アーキテクチャ

**Atomic Design**方法論に従います：

```
Tokens（原子）→ Components（分子）→ Templates（有機体）→ Sections → Pages
```

各レイヤーは下位レイヤーを参照します。コンポーネント仕様はトークン値を参照し、テンプレートはコンポーネントを組み合わせ、ページはテンプレートを使用します。

## AI / バイブコーディング統合

このデザインシステムには**Claude Codeスキル**が同梱されており、AIアシスタントにiOS 27のトークン、コンポーネント寸法、アニメーションパラメータ、レイアウトパターンの完全な知識を提供します。

### スキルのインストール

```bash
# ダウンロードしてインストール
curl -LO https://github.com/seunghan91/ios27-design-system/raw/main/skills/ios27-design.skill
claude install-skill ios27-design.skill
```

または手動でスキルフォルダをコピー：

```bash
git clone https://github.com/seunghan91/ios27-design-system.git
cp -r ios27-design-system/skills/ios27-design ~/.claude/skills/
```

### スキルの提供内容

| ファイル | 内容 |
|---------|------|
| `SKILL.md` | トークンクイックリファレンス、コンポーネント寸法、Liquid Glassパラメータ、アニメーションカーブ |
| `references/tokens.md` | 79色 × 4モードの完全トークンテーブル |
| `references/components.md` | 36コンポーネント仕様（高さ、角丸、パディング、バリアント） |
| `references/layouts.md` | 5テンプレート + 48ページレシピの概要 |
| `references/frameworks.md` | Svelte 5、Rails 8、Flutter、Inertia.jsのコード例 |
| `references/sf-symbols.md` | SF Symbolsカタログ、ウェイト、レンダリングモード |
| `references/accessibility.md` | WCAG目標、Dynamic Type、コントラスト、タッチターゲット |
| `references/liquid-glass-api.md` | Liquid Glassネイティブ API（SwiftUI `glassEffect`、UIKit） |

スキルはiOS 27、Liquid Glass、または`@ios27_design_system/*`のインポートを検出すると自動的にアクティベートされます。

### 他のAIツール向け

スキルファイルはプレーンMarkdownです — **Cursor Rules**、**Windsurf**、**GitHub Copilot**、その他のAIコーディングアシスタントのコンテキストとしても利用できます：

```bash
# Cursor — .cursorrules としてコピー
cp skills/ios27-design/SKILL.md .cursorrules

# 任意のAIツール — スキルフォルダをコンテキストとして参照
```

## コントリビューション

コントリビューションを歓迎します！ヘルプが必要な分野：

- **新フレームワーク**: React Native、SwiftUIラッパー、Jetpack Compose、Angular
- **ダークモード改善**: IC（高コントラスト）モードの検証
- **アクセシビリティ監査**: WCAG AAA準拠チェック
- **アニメーションデモ**: 各フレームワークでのLiquid Glassライブデモ
- **追加ページ**: 実際のアプリ画面レシピの追加

大きなPRを送る前に、まずissueを作成してディスカッションをお願いします。

## ロードマップ

- [x] npmモノレポ（`@ios27_design_system/tokens`、`@ios27_design_system/svelte`、`@ios27_design_system/rails`、...）
- [x] トークンビルドパイプライン（JSON → CSS / JS / Dart）
- [x] Claude Code AIスキル
- [x] GitHub Actions CI/CD
- [ ] pub.dev Dartパッケージ
- [x] [ダークモードトグル付きライブデモ](https://seunghan91.github.io/ios27-design-system/demo/)
- [ ] Storybook / Histoireコンポーネントギャラリー
- [ ] インタラクティブLiquid Glassプレイグラウンド
- [ ] React Native実装
- [ ] SwiftUIラッパーコンポーネント
- [ ] デザインシステムクエリ用MCPサーバー

## ライセンス

MIT License。詳細は[LICENSE](./LICENSE)を参照。

デザイントークンはAppleの公開Figma Community Kitから派生しています。Apple、iOS、iPadOS、Liquid GlassはApple Inc.の商標です。

---

<p align="center">
  <a href="https://dcode-labs.com">Dcode Labs</a>制作<br/>
  <sub>お役に立てたら、スターで他の方にも見つけてもらえます。</sub>
</p>
