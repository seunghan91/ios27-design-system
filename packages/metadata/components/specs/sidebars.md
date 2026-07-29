# iOS 27 Sidebar — Component Spec

> **Source of truth**
> Measured from Apple's official iOS 27 UI Kit (Figma community file 1651309003795292092, kit 27.0.2) on 2026-07-29.
> File key `1he05dQDLN4F7TH3bAB3uk` · page `Sidebars` = node `507:26013` · 파일명 `iOS and iPadOS 27 (Community)`.
> 수치는 REST `/v1/files/{key}/nodes` 응답의 `absoluteBoundingBox` · auto-layout 속성 · `fills` · `style` 실측값이다.
> 킷에 없거나 REST로 확인 불가한 항목은 **[측정 불가]** 로 표기한다.

> **References**
> - Tokens: `../tokens/colors.json`, `../tokens/spacing.json`, `../tokens/typography.json`, `../tokens/animations.json`
> - Inventory: `../../figma-ios27-pages.md`
> - Parent: `../PLAN.md`

---

## 1. 개요

킷 설명문 원문: *"A sidebar appears on the leading side of a view and lets people navigate between sections in your app or game."*

iOS 27 킷의 사이드바는 **자기 배경을 갖지 않는 투명한 320pt 컬럼**이다. 배경 소재는 별도 컴포넌트(`BG`, `10472:45236`)로 분리돼 사이드바 뒤에 전면(edge-to-edge)으로 깔린다. 이 분리가 변경 로그의 *"Extended sidebars to go edge to edge"* + *"Updated background material for sidebars"* 에 대응한다.

### 1.1 페이지 구성 (`507:26013`)

| 노드 | 타입 | 수 | 비고 |
|---|---|---|---|
| `Sidebar` `10464:33764` | COMPONENT_SET | 2 | 최상위 조립 컴포넌트 |
| `BG` `10472:45236` | COMPONENT_SET | 2 | 배경 소재 (창 활성 상태 축) |
| `Sidebar Row` `131:70029` | COMPONENT_SET | **12** | State 4 × Indent Level 3 |
| `Section Header` `131:66427` | COMPONENT | 1 | |
| `Sidebar Search Field` `5840:30516` | COMPONENT | 1 | |
| `_Sidebar - Leading` `147:62237` | COMPONENT_SET | 16 | |
| `_Sidebar - Trailing` `5643:28168` | COMPONENT_SET | 24 | |
| `_Sidebar - Edit Button` `5659:15001` | COMPONENT_SET | 6 | |
| `_Search Field` `5840:30471` | COMPONENT_SET | 6 | |
| `_Section Header` `5840:30052` | COMPONENT_SET | 2 | |
| `_Selection BG` `5840:25291` | COMPONENT_SET | 2 | 선택 행 배경 |
| `_Trailing - Disclosure` `5643:20203` | COMPONENT_SET | 2 | |

### 1.2 27.0.x 변경 사항 (변경 로그 대조)

| 변경 로그 | 킷 실측 확인 |
|---|---|
| Extended sidebars to go edge to edge | 확인. `Sidebar` 컴포넌트 자체는 `fills: []` — 배경이 없다. 소재는 별도 `BG` 컴포넌트가 담당하고, 행/헤더는 좌우 10pt 인셋만 갖는다 |
| Updated background material for sidebars | 확인. `BG` = 컨테이너 `BACKGROUND_BLUR 80` + `Luminosity` 사각형(blend `LUMINOSITY`, 자체 `BACKGROUND_BLUR 120`) + `Saturation` 사각형(blend `SATURATION`, opacity 0.85) 3층 구조 (§5.1) |
| Changed sidebar buttons to Liquid Glass style and adjusted spacing | 확인. 사이드바 툴바 버튼이 `BG` + 심볼 구조의 44pt 글래스 캡슐(`cornerRadius 296`)이 됐고, 버튼 간 간격 12 · 리딩↔트레일링 그룹 간격 2 |
| Updated selected state appearance for sidebar | 확인. 선택 행 배경이 `_Selection BG` — **행 전체 폭 pill (`cornerRadius 100`)** 이며 블렌드 모드 기반 (§5.2) |
| Tinted sidebar symbols | 확인. 리딩 심볼이 `Default` · `Selected` **양쪽 모두** tint (`#0088FF` / `#0091FF`) |

---

## 2. Variants

### 2.1 Sidebar (`10464:33764`) — 2 variants

| 프로퍼티 | 타입 | 값 |
|---|---|---|
| `Sidebar Items#10464:53` | **SLOT** | 행·헤더·검색 필드를 사용자가 채운다 |
| `Floating Window` | VARIANT | `True`, `False` |

`Floating Window` 는 iPadOS 창 모드 대응이다. 실측 차이는 상단 패딩과 툴바 리딩 인셋 둘뿐이다.

| | `False` | `True` |
|---|---|---|
| padding top | **32** | **10** |
| 툴바 `Leading` padding-left | 0 | **11** |

나머지(좌우 10, 하단 10, 폭 320)는 동일.

### 2.2 Sidebar Row (`131:70029`) — 12 variants

| 프로퍼티 | 타입 | 값 |
|---|---|---|
| `Show Image#5643:52` | BOOLEAN | 기본 `true` |
| `Show Trailing#5659:7` | BOOLEAN | 기본 `true` |
| `State` | VARIANT | `Default`, `Selected`, `Disabled`, `Disclosable` |
| `Indent Level` | VARIANT | `0`, `1`, `2` |

> 이전 문서의 12개 변형 이름(`Selected + Focus`, `Badge`, `Editing`, `Drag Active` 등)은 킷에 없다. 12 = **State 4 × Indent 3** 이다. 배지·체크·토글 등은 행의 변형이 아니라 `_Sidebar - Trailing` 의 `Type` 축이 담당한다.

### 2.3 _Sidebar - Leading (`147:62237`) — 16 variants

| 프로퍼티 | 타입 | 값 |
|---|---|---|
| `Symbol#147:59` | TEXT | SF Symbols 글리프 |
| `Title#5660:0` / `Subtitle#5660:7` | TEXT | |
| `Show Subtitle#5660:14` | BOOLEAN | 기본 `false` |
| `Show Edit Button#5660:33` | BOOLEAN | 기본 `false` |
| `Mode` | VARIANT | `Light`, `Dark` |
| `State` | VARIANT | `Default`, `Selected` |
| `Image` | VARIANT | `Symbol`, `Bitmap`, `Collection`, `Hidden` |

### 2.4 _Sidebar - Trailing (`5643:28168`) — 24 variants

| 프로퍼티 | 타입 | 값 |
|---|---|---|
| `Detail#5643:84` | TEXT | `Detail` |
| `Symbol#5643:85` | TEXT | |
| `Show Detail#5726:0` | BOOLEAN | 기본 `true` |
| `Mode` | VARIANT | `Light`, `Dark` |
| `State` | VARIANT | `Default`, `Selected` |
| `Type` | VARIANT | `Detail`, `Checkmark`, `Info`, `Disclosure`, `Symbol`, `Toggle` |

Type 별 폭 (Light / Default 기준, 높이는 모두 44): Detail 52 · Checkmark 82 · Info 82 · Disclosure 70 · Symbol 86 · Toggle 64. `Selected` 는 각각 +2pt (Disclosure 만 +6).

### 2.5 나머지

| 컴포넌트 | 축 |
|---|---|
| `_Sidebar - Edit Button` | `Mode` × `Type` (`Delete`, `Selectable`, `Selected`) — 21 × 21 |
| `_Search Field` | `Mode` × `State` (`Placeholder`, `Typing`, `Value`) |
| `_Section Header` | `Mode` + `Show Disclosure`(bool) + `Show Detail`(bool) |
| `_Selection BG` | `Mode` |
| `_Trailing - Disclosure` | `Open` (`True`/`False`) — 18 × 18 |
| `BG` | `Active` (`True`/`False`) |

---

## 3. 치수 (실측)

### 3.1 컬럼

| 항목 | 값 |
|---|---|
| 킷 사이드바 폭 | **320** |
| 좌우 padding | **10** |
| 콘텐츠 컬럼 폭 | **300** |
| padding top | 32 (`Floating Window=False`) / 10 (`True`) |
| padding bottom | 10 |
| 킷 아트보드 높이 | 802 (예시 높이, 규격 아님) |

> 이전 문서의 기기별 폭 표(320 / 280 / 260)는 킷 근거가 없다. 킷은 320 하나만 정의한다. `UISplitViewController` 의 min/max/preferred 컬럼 폭은 API 영역이며 킷 밖이다 — **[측정 불가]**.

### 3.2 블록 높이

| 블록 | 높이 | 구성 |
|---|---|---|
| Sidebar Toolbar | **54** | 컨트롤 44 + 하단 여백 10 |
| Sidebar Search Field | **64** | 필드 44 + 하단 여백 20 |
| Sidebar Row | **44** | |
| Section Header | **54** | 상단 21 + 텍스트 22 + 하단 11 |

### 3.3 Sidebar Row 내부

```
┌ 44pt ────────────────────────────────────────────────┐
│ 10 │ [Leading ..... FILL] │ 8 │ [Trailing HUG] │ 8 │  │
└──────────────────────────────────────────────────────┘
```

| 항목 | 값 |
|---|---|
| padding left | **10** |
| padding right | **8** |
| Leading ↔ Trailing 간격 | **8** |
| Trailing 내부 padding-right | 8, 아이템 간격 8 |
| Leading 내부: Edit Button ↔ 본문 간격 | 8 (Edit Button 21 × 21, 기본 `visible: false`) |
| 심볼 박스 | **34 × 44** (고정 폭) |
| 심볼 ↔ 타이틀 간격 | **4** |
| 타이틀 ↔ 서브타이틀 간격 | **-2** (겹침) |
| 선택 행 pill | 행 전체 폭, `cornerRadius: 100` |

> 이전 문서의 "아이콘 24 × 24, 아이콘↔레이블 gap 12, 좌측 패딩 16, 우측 패딩 16" 은 킷과 다르다.

### 3.4 들여쓰기

`Indent Level` 이 오르면 `Leading` 폭이 20pt씩 줄어든다 (행 폭 320 기준).

| Indent Level | Leading 폭 |
|---|---|
| 0 | 242 |
| 1 | 222 |
| 2 | 202 |

→ **레벨당 20pt**, 킷 최대 레벨 **2**. (이 값만은 기존 문서와 일치한다.)

### 3.5 Search Field

| 항목 | 값 |
|---|---|
| 높이 | **44** |
| `cornerRadius` | **100** (pill) |
| padding | 11 (상하좌우) |
| 내부 아이템 간격 | 8 |
| fill | `#787880 @16%` |

> 이전 문서의 "36pt, border-radius 10" 은 킷과 다르다.

### 3.6 Section Header

| 항목 | 값 |
|---|---|
| 블록 높이 | **54** |
| padding | L/R **12**, top **21**, bottom **11** |
| 타이틀 | Body 17 / 22 |
| Trailing | Detail 텍스트 + Disclosure 셰브론 18 × 18, 간격 8 |

### 3.7 Sidebar Toolbar (Liquid Glass 버튼)

| 항목 | 값 |
|---|---|
| 툴바 컨트롤 높이 | 44 |
| 리딩 그룹 ↔ 트레일링 그룹 간격 | **2** |
| 그룹 내부 버튼 간격 | **12** |
| 심볼 버튼 | 44 × 44, `cornerRadius 296`, 내부 padding L/R 4, 심볼 36 × 36 |
| 텍스트 버튼 (Edit 등) | 높이 44, padding L/R 8, 내부 텍스트 캡슐 36 (`cornerRadius 100`, blend `LINEAR_BURN`) |

---

## 4. 타이포그래피 (실측)

| 요소 | PostScript | size / lineHeight | letterSpacing |
|---|---|---|---|
| Row Title (Default·Selected 동일) | `SFPro-Regular` | **17 / 22** | **-0.43** |
| Row Subtitle | `SFPro-Regular` | 13 / 18 | -0.08 |
| Row Symbol | `SFPro-Regular` | 17 / 22 | 0 |
| Trailing Detail | `SFPro-Regular` | 17 / 22 | -0.43 |
| Section Header Title | `SFPro-Regular` | **17 / 22** | **-0.43** |
| Section Header Disclosure | `SFPro-Semibold` | 17 / 22 | 0 |
| Search Field 텍스트·심볼 | `SFPro-Regular` | 17 / 22 | -0.08 |

> 두 가지 정정.
> 1. **선택 행이 굵어지지 않는다.** `State=Selected` 의 Title 도 `SFPro-Regular` 400 이다. 기존 문서의 "Regular → Semibold" 는 킷에 없다.
> 2. **Section Header 는 대문자 Footnote 13pt Semibold 가 아니다.** Body 17 / 22 Regular, secondary label 색이며 `textTransform` 도, `letterSpacing 0.06em` 도 없다.

---

## 5. 색상 (실측 · Light 모드 해석값)

색상 대부분이 Figma 변수(`boundVariables`)에 묶여 있어 REST 응답은 **기본 모드(Light) 해석값**을 돌려준다. Dark 값은 아래 명시된 것만 킷에서 직접 읽었다.

### 5.1 배경 소재 `BG` (`10472:45236`)

```
COMPONENT  Active=True|False        effects: BACKGROUND_BLUR radius 80
├ RECTANGLE 'Luminosity'  blend LUMINOSITY   effects: BACKGROUND_BLUR radius 120
└ RECTANGLE 'Saturation'  blend SATURATION   opacity 0.85, fill #808080
```

| | `Active=True` | `Active=False` |
|---|---|---|
| Luminosity opacity | **0.92** | **0.97** |
| Luminosity fill (Light 해석값) | `#DAE6F2` | `#EDF4FA` |
| Luminosity fill blend | `NORMAL` | `LUMINOSITY` |

비활성 창에서는 휘도 레이어가 더 불투명·더 밝아져 사이드바가 뒤로 물러난다.

웹 근사:

```css
.sidebar-bg {
  backdrop-filter: blur(80px) saturate(85%);
  -webkit-backdrop-filter: blur(80px) saturate(85%);
  background: rgba(218, 230, 242, 0.92);   /* Active */
}
.sidebar-bg[data-window-inactive] {
  background: rgba(237, 244, 250, 0.97);
}
```

### 5.2 선택 행 배경 `_Selection BG` (`5840:25291`)

| Mode | 노드 blend | fill |
|---|---|---|
| Light | `LINEAR_BURN` | `#EDEDED` (fill blend `LINEAR_DODGE`) |
| Dark | `LINEAR_DODGE` | `#E0E0E0` (fill blend `LINEAR_DODGE`) |

`cornerRadius: 100`, 행 전체 폭. 즉 선택 상태는 반투명 회색 fill 이 아니라 **블렌드 모드로 배경을 눌러/띄워** 만드는 pill 이다. `Colors/Liquid Glass/Regular` 를 쓰지 않는다.

### 5.3 리딩 심볼 · 레이블

| 요소 | State | Light | Dark |
|---|---|---|---|
| Symbol | `Default` | **`#0088FF`** | **`#0091FF`** |
| Symbol | `Selected` | **`#0088FF`** | **`#0091FF`** |
| Title | Default·Selected | `#000000` | `#FFFFFF` |
| Subtitle | | `#3C3C43 @60%` | `#EBEBF5 @70%` |
| Section Header Title | | `#3C3C43 @60%` | — |
| Search Field 텍스트·심볼 | Placeholder | `#727272` | — |
| Search Field 배경 | | `#787880 @16%` | — |
| Section Header 셰브론 | | `#1A1A1A` | — |

> **Tinted sidebar symbols** 의 실체: 심볼은 선택 여부와 무관하게 항상 tint 색이다. 기존 문서의 "icon.default = Label/Secondary, icon.selected = Tint/Blue" 는 킷과 반대다.

---

## 6. 상태

| State | 킷 표현 |
|---|---|
| `Default` | pill 없음, 심볼 tint, 타이틀 primary |
| `Selected` | `_Selection BG` pill (행 전체 폭, radius 100) 추가. 글자 굵기·심볼 색은 변하지 않음 |
| `Disabled` | 별도 변형 존재 (Indent 0/1/2). 구조는 `Default` 와 동일 — 색 차이는 변수 바인딩이라 REST 해석값으로는 분간되지 않음, **[측정 불가]** |
| `Disclosable` | Trailing 폭이 52 → 70 으로 늘고 `_Trailing - Disclosure` (18 × 18, `Open` True/False) 가 붙는다 |
| hovered / pressed / focused / editing / drag | **킷에 변형 없음 — [측정 불가]**. 이전 문서의 hovered·pressed·focus ring·drag shadow 서술은 킷 근거가 없다 |

---

## 7. 애니메이션

킷은 정적 컴포넌트만 담는다. duration·spring 계수는 Figma 에서 나오지 않는다 — **[측정 불가]**.
아래는 `../tokens/animations.json` 의 프로젝트 토큰이며 Apple 킷 실측이 아니다.

```json
{
  "sidebar": {
    "slideIn":  { "type": "spring", "stiffness": 300, "damping": 38 },
    "slideOut": { "type": "spring", "stiffness": 300, "damping": 38 },
    "rowSelection": { "type": "spring", "stiffness": 500, "damping": 40 },
    "disclosureExpand": { "type": "spring", "stiffness": 380, "damping": 36 }
  }
}
```

킷에서 확인되는 기하 사실만 옮기면 다음과 같다.

- 선택 pill 은 행 전체 폭 · `cornerRadius 100` → 전환은 pill 의 y 이동 + opacity 로 표현한다.
- Disclosure 는 `Open=True/False` 두 정지 상태만 있다. 회전 각도는 킷에 명시되지 않는다.
- `Floating Window` 전환의 실측 차이는 상단 패딩 32 → 10 뿐이다.

---

## 8. 플랫폼별 구현

### 8.1 SwiftUI

```swift
NavigationSplitView(columnVisibility: $columnVisibility) {
    List(SidebarItem.allCases, selection: $selectedItem) { item in
        Label(item.title, systemImage: item.icon)
            .badge(item.badgeCount)
    }
    .navigationTitle("Mail")
    .toolbar {
        ToolbarItem(placement: .topBarTrailing) { EditButton() }
    }
} detail: {
    DetailView(item: selectedItem)
}
// 배경 소재 · 선택 pill · 심볼 tint 는 시스템이 처리
```

킷 폭 320pt 는 `navigationSplitViewColumnWidth(min:ideal:max:)` 의 ideal 값으로 쓰기 적당하다. min/max 는 킷 근거가 없으므로 앱 요구에 맞춰 정한다.

### 8.2 웹 / Svelte 5

```svelte
<nav class="sidebar">
  <div class="sidebar-bg" aria-hidden="true"></div>

  <div class="sidebar-toolbar">
    <div class="toolbar-group">…</div>
    <div class="toolbar-group toolbar-group--trailing">…</div>
  </div>

  <div class="sidebar-search"><input type="search" placeholder="Search" /></div>

  <ul class="sidebar-list">
    {#each items as item}
      {#if item.isSection}
        <li class="section-header">{item.title}</li>
      {:else}
        <li>
          <button
            class="row" class:selected={selectedId === item.id}
            style="--indent: {item.depth ?? 0}"
            onclick={() => (selectedId = item.id)}
          >
            <span class="row-symbol">{item.symbol}</span>
            <span class="row-title">{item.title}</span>
            {#if item.detail}<span class="row-detail">{item.detail}</span>{/if}
          </button>
        </li>
      {/if}
    {/each}
  </ul>
</nav>

<style>
  /* 실측: 폭 320, 좌우 인셋 10, 콘텐츠 300 */
  .sidebar {
    position: relative;
    width: 320px;
    padding: 32px 10px 10px;      /* Floating Window=False */
    display: flex;
    flex-direction: column;
  }
  .sidebar[data-floating-window] { padding-top: 10px; }

  /* 배경은 별도 레이어 — edge to edge */
  .sidebar-bg {
    position: absolute;
    inset: 0;
    backdrop-filter: blur(80px) saturate(85%);
    -webkit-backdrop-filter: blur(80px) saturate(85%);
    background: rgba(218, 230, 242, 0.92);
    z-index: -1;
  }

  /* 툴바: 컨트롤 44 + 하단 여백 10 = 54 */
  .sidebar-toolbar {
    display: flex;
    justify-content: space-between;
    gap: 2px;
    height: 44px;
    margin-bottom: 10px;
  }
  .toolbar-group { display: flex; gap: 12px; }

  /* 검색: 필드 44 + 하단 여백 20 = 64 */
  .sidebar-search input {
    width: 100%;
    height: 44px;
    padding: 11px;
    border: none;
    border-radius: 100px;
    background: rgba(120, 120, 128, 0.16);
    font-size: 17px;
    line-height: 22px;
    letter-spacing: -0.08px;
    color: #727272;
  }
  .sidebar-search { margin-bottom: 20px; }

  .row {
    position: relative;
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    height: 44px;
    padding-left: calc(10px + var(--indent) * 20px);  /* 레벨당 20pt */
    padding-right: 8px;
    border: none;
    background: none;
    border-radius: 100px;
  }
  .row.selected {
    background: #ededed;
    mix-blend-mode: multiply;                          /* LINEAR_BURN 근사 */
  }

  .row-symbol {
    width: 34px;                                       /* 실측: 고정 34pt */
    margin-right: 4px;                                 /* 실측: 심볼↔타이틀 4pt */
    color: #0088ff;                                    /* 항상 tint */
    font-size: 17px;
    line-height: 22px;
  }
  .row-title {
    flex: 1;
    font-size: 17px;
    line-height: 22px;
    letter-spacing: -0.43px;
    font-weight: 400;                                  /* 선택돼도 그대로 */
    color: #000;
    text-align: left;
  }
  .row-detail { color: rgba(60, 60, 67, 0.6); font-size: 17px; }

  /* 섹션 헤더: 21 + 22 + 11 = 54 */
  .section-header {
    height: 54px;
    padding: 21px 12px 11px;
    font-size: 17px;
    line-height: 22px;
    letter-spacing: -0.43px;
    color: rgba(60, 60, 67, 0.6);
    text-transform: none;                              /* 대문자 변환 없음 */
  }

  @media (prefers-color-scheme: dark) {
    .sidebar-bg { background: rgba(28, 28, 30, 0.92); }
    .row.selected { background: #e0e0e0; mix-blend-mode: screen; }
    .row-symbol { color: #0091ff; }
    .row-title { color: #fff; }
    .row-detail { color: rgba(235, 235, 245, 0.6); }
  }
</style>
```

---

## 9. 접근성

- **터치 타겟**: 행 44pt, 툴바 버튼 44 × 44 — 충족.
- **선택 상태 전달**: 선택 pill 은 블렌드 기반 저대비 표시다. 글자 굵기도 심볼 색도 변하지 않으므로 시각 신호가 배경에 의존한다. `aria-current` / `accessibilityTraits: .selected` 를 반드시 함께 준다.
- **심볼 대비**: `#0088FF` on `#DAE6F2` ≈ 3.2:1 — 텍스트가 아닌 아이콘이므로 비텍스트 대비 3:1 기준은 충족하나 여유가 크지 않다.
- **키보드 포커스**: 킷에 포커스 링 변형이 없다 — **[측정 불가]**. 플랫폼 기본 포커스 표시를 쓴다.
- **Disclosure**: `Open` 상태를 `aria-expanded` 로 노출한다.

---

## 10. 킷과 어긋나 정정한 서술

| 기존 서술 | 킷 실측 | 근거 |
|---|---|---|
| Sidebar Row 12 variants = Default / Selected+Focus / Badge / Editing / Drag Active … | 12 = `State` 4 (`Default`, `Selected`, `Disabled`, `Disclosable`) × `Indent Level` 3 | `131:70029` `componentPropertyDefinitions` |
| 기기별 사이드바 폭 320 / 280 / 260 | 킷은 **320 하나**. 컬럼 폭 범위는 킷 밖 | `10464:33764` |
| Search Field 36pt, radius 10 | **44pt, radius 100 (pill)**, fill `#787880 @16%` | `5840:30471` |
| Section Header 28pt, Footnote 13pt Semibold, uppercase, ls 0.06em | **54pt 블록**, Body **17 / 22 Regular**, 변환 없음, ls -0.43 | `5840:30052` |
| 선택 시 레이블 Regular → Semibold | 굵기 변화 없음 (양쪽 `SFPro-Regular`) | `147:62237` Selected/Default 변형 |
| icon.default = Label/Secondary, icon.selected = Tint/Blue | 심볼은 **항상 tint** (`#0088FF` / `#0091FF`) | `147:62237` 양 변형 fills |
| 아이콘 24 × 24, 아이콘↔레이블 gap 12, 좌우 패딩 16 | 심볼 박스 **34 × 44**, gap **4**, padding **L 10 / R 8**, Leading↔Trailing **8** | `131:70028` auto-layout |
| 선택 배경 = `Colors/Liquid Glass/Regular` (폴백 Fill/Quaternary) | `_Selection BG` — 블렌드 모드 pill (`LINEAR_BURN` `#EDEDED` / `LINEAR_DODGE` `#E0E0E0`), radius 100 | `5840:25291` |
| 배경 = `Colors/Background/Secondary` (#F2F2F7 / #1C1C1E) | `Sidebar` 는 `fills: []`. 소재는 별도 `BG` 컴포넌트 — blur 80 + Luminosity(blur 120) + Saturation 3층 | `131:70868`, `10472:45236` |
| hovered / pressed / focus ring / editing / drag-active 상태 정의 | 킷에 해당 변형 없음 | `Sidebar Row` 변형 목록 |
| 배지 minWidth 20, radius 10 | 배지는 행 변형이 아니라 `_Sidebar - Trailing` 의 `Type` 축 (Detail/Checkmark/Info/Disclosure/Symbol/Toggle). 별도 배지 타입 없음 | `5643:28168` |
| 툴바 영역 44pt + Safe Area | 툴바 블록 **54pt** (44 + 하단 여백 10). Safe Area 는 킷 밖 | `131:70868` |
