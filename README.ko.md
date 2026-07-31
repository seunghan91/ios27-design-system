<h1 align="center">iOS 27 Design System</h1>

<p align="center">
  <strong>iOS 27의 Liquid Glass를 복사해 바로 쓰는 코드로 옮겨뒀다.</strong>
</p>

<p align="center">
  디자인 토큰과 컴포넌트 명세 36종, 페이지 레시피 48개가 CSS·JS로 나와 있다.<br/>
  WWDC 2026에서 애플이 다시 손본 그대로 — 투명도 슬라이더, 어두운 엣지, 다층 앱 아이콘.<br/>
  <strong>React·Svelte·Rails·Flutter</strong>에 붙여 넣으면 된다.
</p>

<p align="center">
  <sub><strong>웹 구현체다.</strong> SwiftUI 패키지는 없다 — 저장소에 <code>.swift</code> 파일이 없다.<br/>
  SwiftUI에서는 색상·치수 스펙 참조용으로 쓴다.</sub>
</p>

<p align="center">
  <a href="./docs/whats-new-in-ios27.md">iOS 27 변경점</a> ·
  <a href="./docs/icon-spec.md">아이콘 모델</a> ·
  <a href="./README.md">English</a> · <a href="./README.ja.md">日本語</a> · <a href="./README.zh.md">中文</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/iOS_27-Liquid_Glass-007AFF?style=for-the-badge" alt="iOS 27" />
  <img src="https://img.shields.io/badge/Frameworks-4-34C759?style=for-the-badge" alt="4 frameworks" />
  <img src="https://img.shields.io/badge/Components-36-FF9500?style=for-the-badge" alt="36 components" />
  <img src="https://img.shields.io/badge/Pages-48-FF2D55?style=for-the-badge" alt="48 pages" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT" />
</p>

---

## 왜 만들었나

Apple은 WWDC 2026에서 Liquid Glass를 다시 손봤고, 2026-06-23에 iOS 27 공식 디자인 킷을
**Figma·Sketch**용으로 냈다. 다만 그건 디자인 툴 파일이다 — 그리는 데 쓸 컴포넌트는 주지만
빌드에 쓸 토큰은 아니다. Apple 툴체인 밖에서는 여전히 손으로 옮겨야 한다.

이 프로젝트는 iOS 27 디자인 언어를 지금 쓸 수 있는 토큰과 명세로 옮긴다. 프레임워크
4종을 지원하며, [ios26-design-system](https://github.com/seunghan91/ios26-design-system)을
잇고 그 컴포넌트·페이지 카탈로그를 그대로 승계한다.

## iOS 27에서 바뀐 것

Liquid Glass를 갈아엎지 않았다. iOS 27은 가독성과 제어권을 다듬은 판이다.
상세는 [docs/whats-new-in-ios27.md](./docs/whats-new-in-ios27.md).

| 변경 | 내용 | 이 레포에서 |
|---|---|---|
| **투명도 슬라이더** | ultra clear ↔ fully tinted 무단계 시스템 슬라이더가 이분법 Reduce Transparency를 대체 | `--ios27-glass-transparency` + 프리셋 5종 |
| **확산 강화** | 복잡한 배경이 차분한 면으로 정리됨 | frost 반경 상향 |
| **어두운 엣지** | 유리와 뒤 콘텐츠를 가르는 어두운 테두리 | `--ios27-glass-edge-*` |
| **밝아진 스페큘러** | 번들거림이 아니라 모서리에 걸린 빛으로 읽힘 | `--ios27-glass-specular-*` |
| **유니폼 툴바** | 콘텐츠가 상단 바 밑으로 스크롤되면 균일한 바가 깔림 | `.ios27-toolbar-uniform` |
| **사이드바** | edge-to-edge, 컬러 아이콘 복귀 | `.ios27-sidebar` |
| **Prominent Tab** | 검색은 분리 캡슐로 유지, 그 슬롯을 임의 탭도 쓸 수 있게 일반화 | 컴포넌트 명세 |
| **다층 앱 아이콘** | 아트워크 자체에 유리 레이어 다층화, 자이로 시머 제거 | `tokens/src/icons.json`, `.ios27-app-icon` |

### 투명도 슬라이더 쓰는 법

불투명도와 blur를 하드코딩하는 대신 스케일 변수에 연결하면 설정을 따라간다.

```css
@import '@ios27_design_system/tokens/css/materials';
```

```html
<!-- 시스템 기본값을 따름 -->
<nav class="ios27-liquid-glass-me">…</nav>

<!-- 양 끝에 고정 -->
<nav class="ios27-liquid-glass-me ios27-glass-ultra-clear">…</nav>
<nav class="ios27-liquid-glass-me ios27-glass-fully-tinted">…</nav>
```

`prefers-reduced-transparency: reduce`는 슬라이더보다 우선한다. 실기기와 마찬가지로
접근성 설정이 개인화 설정 위에 놓인다.

## 설치

```bash
# 디자인 토큰 (CSS 변수, JS/TS, Dart)
npm install @ios27_design_system/tokens

# 프레임워크 패키지
npm install @ios27_design_system/react           # React 18 / 19
npm install @ios27_design_system/svelte          # Svelte 5
npm install @ios27_design_system/rails           # Rails 8 + Hotwire
npm install @ios27_design_system/svelte-inertia  # Svelte 5 + Inertia.js

# 컴포넌트 명세·페이지 레시피 (문서 / AI 컨텍스트용)
npm install @ios27_design_system/metadata
```

## 구성

```
ios27-design-system/                 # pnpm 모노레포 + Turborepo
├── packages/
│   ├── tokens/                      # @ios27_design_system/tokens
│   │   ├── src/                     # 소스 JSON 6개
│   │   │   ├── colors.json          # 79변수 × 4모드
│   │   │   ├── typography.json      # 11스타일 × 4변형 + Dynamic Type
│   │   │   ├── materials.json       # Liquid Glass, 투명도 슬라이더,
│   │   │   │                        #   유니폼 툴바, 사이드바
│   │   │   ├── icons.json           # iOS 27 다층 앱 아이콘 모델
│   │   │   ├── spacing.json         # 8pt 그리드, radius, 컴포넌트 치수
│   │   │   └── animations.json      # 스프링 커브, Liquid Glass 모핑
│   │   ├── dist/css/                # tokens · typography · materials · icons
│   │   │                            #   · spacing · animations · legacy-aliases
│   │   └── build.js                 # 토큰 파이프라인 (순수 Node, 의존성 없음)
│   │
│   ├── react/                       # 컴포넌트 14종 + Storybook
│   ├── svelte/                      # CSS 전용
│   ├── rails/                       # CSS + Stimulus + ERB 파셜
│   ├── svelte-inertia/              # CSS 전용 + Rails 레이아웃
│   ├── flutter/                     # Dart 상수
│   └── metadata/                    # 컴포넌트 명세 36 · 템플릿 5
│                                    #   · 섹션 5 · 페이지 레시피 48
│
├── docs/
│   ├── whats-new-in-ios27.md        # iOS 26 → 27 변경점과 출처
│   └── icon-spec.md                 # 앱 아이콘 모델·작업 절차
│
└── skills/ios27-design/             # Claude Code / AI 스킬 (레퍼런스 9종)
```

## 토큰 이름 규칙

정규 접두사는 **`--ios27-*`**다.

```css
--ios27-color-accent-blue
--ios27-font-body-size
--ios27-space-4
--ios27-radius-lg
--ios27-glass-edge-color
```

iOS 26 이름(`--color-*`, `--font-*`, `--space-*` 등)은 별칭 레이어로 계속 해석되므로,
옛 이름으로 짠 컴포넌트도 그대로 돈다.

```css
@import '@ios27_design_system/tokens/css/legacy';  /* --color-* → --ios27-color-* */
```

새로 쓰는 코드는 정규 이름을 쓴다. 별칭 파일은 손으로 관리하지 않고 생성된다.

## 빠른 시작

### 토큰 (프레임워크 무관)

```js
import { colors, typography, materials, icons } from '@ios27_design_system/tokens';

import '@ios27_design_system/tokens/css';              // 컬러
import '@ios27_design_system/tokens/css/typography';   // 타입 스케일
import '@ios27_design_system/tokens/css/materials';    // Liquid Glass + 슬라이더
import '@ios27_design_system/tokens/css/icons';        // 다층 앱 아이콘
import '@ios27_design_system/tokens/css/spacing';      // 그리드, radius, 치수
import '@ios27_design_system/tokens/css/animations';   // 스프링, 지속시간
```

### React 18 / 19

```tsx
import '@ios27_design_system/react/styles.css';
import { Button, Toolbar, ListSection, ListRow, Toggle } from '@ios27_design_system/react';

export function Settings() {
  return (
    <Page toolbar={<Toolbar title="설정" largeTitle />}>
      <ListSection header="일반">
        <ListRow trailing={<Toggle defaultChecked label="Wi-Fi" />}>Wi-Fi</ListRow>
      </ListSection>
      <Button variant="filled" size="large">완료</Button>
    </Page>
  );
}
```

### Svelte 5

```svelte
<script>
  import '@ios27_design_system/svelte/tokens.css';
  import '@ios27_design_system/svelte/typography.css';
  import '@ios27_design_system/svelte/materials.css';
</script>

<button class="ios27-button ios27-liquid-glass-sm">완료</button>
```

### Rails 8

```erb
<%= stylesheet_link_tag "ios27/tokens" %>
<%= render "shared/ios27/toolbar", title: "설정" %>
```

### Flutter

```dart
import 'package:ios27_design/ios27_theme.dart';

MaterialApp(
  theme: iOS27Theme.light(),
  darkTheme: iOS27Theme.dark(),
);
```

## 앱 아이콘

iOS 27은 앱 아이콘을 아트워크에 유리 레이어를 여러 겹 심는 방식으로 다시 짰다.
모델·작성 지침·작업 절차는 [docs/icon-spec.md](./docs/icon-spec.md)에 있고,
기계가 읽는 형태는 [`packages/tokens/src/icons.json`](./packages/tokens/src/icons.json)이다.

```html
<div class="ios27-app-icon">
  <div class="ios27-app-icon__layer--background"></div>
  <div class="ios27-app-icon__layer--middle"></div>
  <div class="ios27-app-icon__layer--foreground"></div>
</div>
```

Apple 템플릿과 Icon Composer는
[developer.apple.com/design/resources](https://developer.apple.com/design/resources/)에서
Apple 라이선스로 받는다. **이 레포는 재배포하지 않는다.**

## 컴포넌트 명세

각 명세는 치수(pt), 크기 × 스타일 × 상태 × 모드 전 축의 변형, 토큰 매핑, 상태 전이,
애니메이션 커브, 접근성(최소 44×44pt 터치 타깃, 대비), 프레임워크별 구현 노트를 담는다.

**컴포넌트 36종** — 탭바, 툴바, 버튼, 리스트 행, 얼럿, 시트, 알림, 진행 표시,
세그먼티드 컨트롤, 토글, 슬라이더, 스테퍼, 텍스트 필드, 피커, 검색 필드, 디스클로저,
사이드바, 메뉴, 컨텍스트 메뉴, 액션 시트, 팝오버, 차트, 게이지, 평점 표시, 레이블,
키보드, 위젯, 앱 아이콘, Face ID, 윈도우, 시스템 UI 등.

**페이지 레시피 48종** — iPhone 25, iPad 23. 각 화면을 템플릿 + 컴포넌트로 분해한다.

## 아키텍처

```
토큰(atoms) → 컴포넌트(molecules) → 템플릿(organisms) → 섹션 → 페이지
```

각 층은 아래 층을 참조한다. 명세는 토큰 값을, 템플릿은 컴포넌트를 참조하고,
페이지는 템플릿을 실체화한다.

## AI / 에이전트 연동

`skills/ios27-design/`은 레퍼런스 9종을 갖춘 Claude Code 스킬이다. 토큰, 컴포넌트,
레이아웃, 프레임워크, SF Symbols, 접근성, 유리 가독성, Liquid Glass 네이티브 API 매핑.

```bash
git clone https://github.com/seunghan91/ios27-design-system.git
cp -r ios27-design-system/skills/ios27-design ~/.claude/skills/
```

전부 일반 마크다운이라 Cursor 룰, Windsurf 컨텍스트 등 어느 코딩 에이전트에도 그대로 쓴다.

## 출처와 라이선스

독립적인 MIT 라이선스 재구현이다. Apple이 **공개한 값과 지침**을 참조할 뿐,
Apple의 에셋·심볼·템플릿·킷 파일을 재배포하지 않는다.

- **iOS 27 변경점** — WWDC 2026 키노트와 Platforms State of the Union(2026-06-08),
  Apple 개발자 문서, 개발자 베타 보도. 출처 목록은
  [docs/whats-new-in-ios27.md](./docs/whats-new-in-ios27.md)에 있다.
- **승계한 값** — [ios26-design-system](https://github.com/seunghan91/ios26-design-system)에서
  가져왔고, 그 출처는 공식
  [iOS & iPadOS 26 Figma Community Kit](https://www.figma.com/community/file/1527721578857867021)이다.
- **Apple 공식 iOS 27 킷** —
  [Figma](https://www.figma.com/community/file/1651309003795292092/ios-and-ipados-27)·Sketch,
  2026-06-23 배포, 2026-07-24 갱신. 이 레포를 그 킷과 대조하는 일은 아직 남아 있고 로드맵에 있다.
- **Apple Design Resources**(아이콘 템플릿, Icon Composer 데모 프로젝트)는 Apple 자체
  라이선스를 따른다. Apple 플랫폼용 목업 제작은 허용하지만 추출·재배포는 허용하지 않는다.
  이 레포에 포함하지 않았다.

> **Apple 공식 iOS 27 킷과 부분 대조를 마쳤다.** Apple은
> [2026-06-23](https://developer.apple.com/news/?id=e2lxw9l1)에 iOS 27 Figma·Sketch
> 디자인 킷을 냈고, 이 레포는 2026-07-29에 Figma REST API로 **킷 27.0.2**(Figma
> [1651309003795292092](https://www.figma.com/community/file/1651309003795292092/ios-and-ipados-27))와
> 대조했다.
>
> | 영역 | 상태 |
> |---|---|
> | Liquid Glass regular·clear, scroll edge effect, 유니폼 툴바 | **실측 반영** |
> | 앱 아이콘 캔버스·그리드·안전영역·squircle 곡률·레이어 슬롯 | **실측 반영** |
> | spacing·radius·컴포넌트 치수 | **실측 반영** — 값 31건 변경, 키 74건 추가 |
> | 타이포그래피 | **실측 반영** — Dynamic Type 보정, AX 타이틀 추가 |
> | 컬러 | **실측 결과 iOS 26과 동일.** `fills`만 미검증 — 킷의 Fills 그리드가 label 변수에 바인딩돼 있다 |
> | 탭바·사이드바·툴바 명세 | **실측 반영** |
> | 나머지 컴포넌트 명세·페이지 레시피 | 아직 iOS 26 |
>
> Figma의 `GLASS` 이펙트는 blur 반경을 REST API로 노출하지 않아 `backdropBlur`만
> 웹 근사로 남았고, `materials.json`의 나머지는 킷에서 옮긴 값이다. 재질 자체의 수치는
> Apple이 공개하지 않으므로 Apple 플랫폼에서는 SwiftUI `glassEffect` API를 쓴다.

> **라이트/다크 패리티는 의무다.** 모든 토큰과 컴포넌트는 두 모드를 갖춰 배포하고,
> 단일 모드 기여는 반려한다 — [CONTRIBUTING.md](./CONTRIBUTING.md#lightdark-parity-contract) 참조.
>
> 다만 Apple은 iOS 27 킷의 Colors 페이지에서 **increased contrast 모드를 제거했다**
> (킷 변경로그 27.0.0: 하위 컴포넌트 지원이 제한적이라 라이트/다크 전환을 방해함).
> iOS 26에서 물려받은 4모드 계약은 컬러에 한해 Apple 킷과 더는 일치하지 않는다.
> Increased Contrast는 런타임에 존중할 접근성 설정으로 남고, 별도 저작 모드가 아닐 뿐이다.

## 로드맵

- [x] 토큰 파이프라인 (JSON → CSS / JS / Dart), 의존성 없음
- [x] iOS 27 투명도 슬라이더, 엣지, 스페큘러, 유니폼 툴바, 사이드바
- [x] iOS 27 다층 앱 아이콘 모델
- [x] 정규 `--ios27-*` 네이밍 + 레거시 별칭
- [x] Claude Code AI 스킬
- [ ] **Apple 공식 iOS 27 Figma 킷과 대조** (파일 1651309003795292092)
- [ ] 라이브 데모 iOS 27 기준 재작성
- [ ] iOS 27 토큰으로 스크린샷 재생성
- [ ] pub.dev Dart 패키지
- [ ] Storybook 컴포넌트 갤러리
- [ ] SwiftUI 래퍼 컴포넌트
- [ ] 디자인 시스템 질의용 MCP 서버

## 기여

도움이 필요한 곳: 새 프레임워크(React Native, SwiftUI, Jetpack Compose), Increased
Contrast 검증, WCAG 감사, 라이브 유리 데모, 페이지 레시피 추가. 큰 PR은 이슈를 먼저 연다.

## 라이선스

MIT — [LICENSE](./LICENSE) 참조.

Apple, iOS, iPadOS, watchOS, Liquid Glass, SF Symbols는 Apple Inc.의 상표다.
이 프로젝트는 Apple과 제휴 관계가 없고 Apple의 보증을 받지 않았다.

---

<p align="center">
  Built by <a href="https://dcode-labs.com">Dcode Labs</a><br/>
  <sub>시간을 아꼈다면 스타 하나가 다른 사람에게도 도움이 된다.</sub>
</p>
