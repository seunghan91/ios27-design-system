# Tab Bar — iOS 27 컴포넌트 스펙

> **Source of truth**
> Measured from Apple's official iOS 27 UI Kit (Figma community file 1651309003795292092, kit 27.0.2) on 2026-07-29.
> File key `1he05dQDLN4F7TH3bAB3uk` · page `Tab Bars` = node `507:24689` · 파일명 `iOS and iPadOS 27 (Community)`.
> 아래 수치는 REST `/v1/files/{key}/nodes` 응답의 `absoluteBoundingBox` · auto-layout 속성 · `fills` · `style` 실측값이다.
> 킷에 없거나 REST로 확인 불가한 항목은 **[측정 불가]** 로 표기한다.

> **References**
> - Tokens: `../tokens/colors.json`, `../tokens/spacing.json`, `../tokens/animations.json`
> - Inventory: `../../figma-ios27-pages.md`
> - Parent: `../PLAN.md`

---

## 1. Overview

iOS 27 Tab Bar는 앱 최상위 섹션 간 이동을 담당한다. 킷 설명문 원문: *"A tab bar lets people navigate between top-level sections of your app."*

iOS 27 킷에서 탭바는 화면 전체를 덮는 바가 아니라 **safe area 위에 떠 있는 Liquid Glass 캡슐**이다. 캡슐 바깥은 완전히 투명하고, 콘텐츠는 그 아래로 흐른다.

| 항목 | 값 |
|------|-----|
| **Tab Bar - iPhone** | `3:70967` — COMPONENT_SET, **24 variants** |
| **Tab Bar - iPad** | `2524:7957` — COMPONENT (단일), `Buttons` SLOT 보유 |
| **_Tab Bar Button - iPhone** | `5735:65307` — 4 variants (Mode × Selected) |
| **_Tab Bar Button - iPhone - Search** | `5735:65306` — 4 variants (Mode × Is Selected) |
| **_Tab Bar Button - iPad - Text** | `5735:64660` — 4 variants |
| **_Tab Bar Button - iPad - Symbol** | `5735:64661` — 4 variants |
| **섹션 그룹** | `507:24689` — Tab Bars |

### 1.1 27.0.x 변경 사항 (킷 변경 로그 대조 결과)

| 변경 로그 | 킷 실측 확인 |
|---|---|
| Implemented slots for customizing how many tabs are shown | 부분 확인. **iPad 만 SLOT** (`Buttons` = `2524:7960`). iPhone 은 `Tabs` VARIANT (2/3/4/5) 로 개수를 고른다 — 페이지 전체에서 SLOT 노드는 iPad 것 하나뿐 |
| Renamed "Separate Search" to "Prominent Tab" | 확인. `Separate Search` 불리언은 사라졌고 `Type` VARIANT 가 `Default` / `Search Role` / `Prominent Tab` 3값을 갖는다 |
| Refactored component to use fewer variants and better match the new API | 확인. 축이 `Minimized` × `Tabs` × `Type` 3개 = 24 variants |
| Adjusted appearance of tinted selected tab | 확인. 선택 탭은 단색 tint 가 아니라 `FFFFFF @50%` 라이트닝 레이어 + `Tint (Plus D/L)` 블렌드 레이어의 2단 합성 (§4.2) |
| Added diamond symbol to minimized tab bar | 확인. 최소화 탭바는 단일 40pt 원형 글래스 캡슐 안에 **채워진 마름모(diamond.fill)** 심볼 하나만 표시 — 렌더 이미지로 육안 확인 |
| (27.0.2) Fixed unlinked Light / Dark variable bindings (5th tab, backgrounds) | 확인 불가 — 수정 전 상태와 비교할 이력이 없다. 현재 `Tabs=5` 변형과 BG 인스턴스의 fills 는 모두 `boundVariables` 로 연결돼 있다 |

---

## 2. Variants

### 2.1 Tab Bar - iPhone (`3:70967`) — 24 variants

**componentPropertyDefinitions (실측):**

| 프로퍼티 | 타입 | 기본값 | 값 |
|---|---|---|---|
| `Minimized` | VARIANT | `False` | `False`, `True` |
| `Tabs` | VARIANT | `2` | `2`, `3`, `4`, `5` |
| `Type` | VARIANT | `Default` | `Default`, `Search Role`, `Prominent Tab` |

> ⚠️ `Separate Search` 라는 프로퍼티는 **iOS 27 킷에 존재하지 않는다.** 이전 문서가 쓰던 `Separate Search: True/False` × `Minimized` × `Tabs` 16-variant 표는 iOS 26 킷 구조다.

**Type 축 의미 (구조 실측 기준):**

| Type | 구조 |
|---|---|
| `Default` | 탭 전부가 하나의 글래스 캡슐(`Tab Bar Buttons`) 안에 들어간다 |
| `Search Role` | 캡슐이 둘로 쪼개진다 — 주 탭 그룹 캡슐 + 트레일링 단독 캡슐. 트레일링 캡슐 심볼 = 돋보기 (`U+1002AB`) |
| `Prominent Tab` | 기하 구조는 `Search Role` 과 동일. **다른 점은 트레일링 캡슐의 심볼뿐** (`U+100093`) — 검색이 아닌 앱 정의 강조 탭 |

즉 iOS 27 에서 검색은 "탭바로 재통합"된 것이 아니다. 검색은 **주 탭 그룹에서 분리된 별도 캡슐**로 남아 있고, 그 분리 캡슐 슬롯을 검색이 아닌 임의의 강조 탭으로도 쓸 수 있게 일반화된 것이 `Prominent Tab` 이다.

`Search Role` / `Prominent Tab` 에서 `Tabs` 값은 **트레일링 캡슐을 포함한 총 탭 수**다. `Tabs=5` 면 주 그룹 4 + 트레일링 1.

### 2.2 _Tab Bar Button - iPhone (`5735:65307`)

| 프로퍼티 | 타입 | 값 |
|---|---|---|
| `Symbol#5735:9` | TEXT | SF Symbols 글리프 (기본 `U+1007C9`) |
| `Label#5735:10` | TEXT | `Label` |
| `Mode` | VARIANT | `Light`, `Dark` |
| `Selected` | VARIANT | `True`, `False` |

### 2.3 _Tab Bar Button - iPhone - Search (`5735:65306`)

프로퍼티는 위와 같되 레이블이 없고, 선택 축 이름이 `Is Selected` 다 (`Selected` 아님 — 인스턴스 오버라이드 시 주의).

### 2.4 Tab Bar - iPad (`2524:7957`)

COMPONENT_SET 이 아니라 **단일 COMPONENT**. 내부 구성: `BG` → `Sidebar` 버튼 → `Buttons` **SLOT** → `Search` 버튼.

---

## 3. Dimensions (실측)

측정 기준 아트보드 폭 402pt (iPhone 16 Pro).

### 3.1 iPhone — 프레임 · 패딩

| Minimized | 프레임 | padding top | 컨트롤 높이 | padding bottom |
|---|---|---|---|---|
| `False` | 402 × **95** | 16 | **54** | 25 |
| `True` | 402 × **88** | 16 | **40** | 32 |

> 프레임 높이 95 / 88 은 홈 인디케이터 여백까지 포함한 값이다. 유효 컨트롤 높이는 54pt(기본) / 40pt(최소화).

### 3.2 iPhone — 좌우 패딩 · 탭 폭

`Type=Default`:

| Tabs | padding L/R | 그룹 폭 | 탭 폭 | 탭 간격 |
|---|---|---|---|---|
| 2 | 111 | 180 | 92.0 | **-8** (겹침) |
| 3 | 68 | 266 | 92.7 | -8 |
| 4 | 25 | 352 | 93.0 | -8 |
| 5 | 25 | 352 | 76.0 | -8 |

`Type=Search Role` / `Prominent Tab` (`Minimized=False`):

| Tabs | padding L/R | 주 그룹 폭 | 주 그룹 탭 수 / 폭 | 그룹↔트레일링 간격 | 트레일링 캡슐 |
|---|---|---|---|---|---|
| 2 | 25 | 120 | 1 / 116.0 | 16 | 54 × 54 |
| 3 | 25 | 236 | 2 / 120.0 | 16 | 54 × 54 |
| 4 | 25 | 282 | 3 / 98.0 | 16 | 54 × 54 |
| 5 | 25 | 282 | 4 / 75.5 | 16 | 54 × 54 |

`Minimized=True`: `Type` 과 무관하게 padding L/R 32, 컨트롤 40pt. 기본형은 캡슐 하나, 분리형은 리딩 캡슐 40 + 트레일링 캡슐 40 을 `SPACE_BETWEEN` 으로 양끝 배치.

### 3.3 글래스 배경(BG) 오버사이즈

`BG` 인스턴스는 콘텐츠보다 **각 변 4pt씩 크다.**

| 컨트롤 | 콘텐츠 | BG |
|---|---|---|
| 탭 그룹 (Tabs=2, Default) | 180 × 54 | **188 × 62** |
| 탭 그룹 (Tabs=5, Default) | 352 × 54 | **360 × 62** |
| 트레일링 캡슐 | 54 × 54 | **62 × 62** |
| 최소화 캡슐 | 40 × 40 | **48 × 48** |

CSS로 옮길 때는 캡슐에 `padding: 4px` 를 주거나 배경 레이어를 `inset: -4px` 로 확장한다.

### 3.4 탭 버튼 내부

| 항목 | 값 |
|---|---|
| 탭 버튼 padding | L/R 8, top 6, bottom 7 |
| 심볼↔레이블 간격 | 1 (선택) / 0.5 (비선택) |
| 심볼 박스 높이 | 28 |
| 레이블 높이 | 12 |
| 선택 pill (`Selection`) | 콘텐츠보다 4pt 넓음 (예: 72 → **76**), `cornerRadius: 100` |

### 3.5 iPad

| 항목 | 값 |
|---|---|
| Tab Bar - iPad 프레임 | 491 × **44** |
| 내부 padding | 4 (상하좌우 균일) |
| Sidebar 버튼 / Search 버튼 | 54 × 36, padding L/R 16 · T/B 8 |
| `Buttons` SLOT | 375 × 36 |
| 탭 (텍스트형) | 74~76 × **36**, padding L/R 18 · T/B 8, 선택 시 `cornerRadius: 100` |

---

## 4. 색상 실측

### 4.1 비선택 탭

| Mode | 심볼 · 레이블 fill | 노드 blend mode |
|---|---|---|
| Light | `#1A1A1A` | `LINEAR_BURN` |
| Dark | `#F5F5F5` | `LINEAR_DODGE` |

> 이전 문서의 `#999999` / `#7E7E7E` (`miscellaneous.tabUnselected`) 는 킷과 맞지 않는다. 킷은 거의 불투명한 흑/백 색을 깔고 **블렌드 모드로** 배경과 섞어 회색으로 보이게 만든다. 단색 알파 회색으로 치환하면 글래스 위에서 대비가 달라진다.

### 4.2 선택 탭 (tinted) — 3층 합성

`Selected=True` 탭은 단색 tint 를 칠하지 않는다. 아래 순서로 쌓인다.

```
1) Selection pill      cornerRadius 100
   Light  fill #EDEDED, blend LINEAR_BURN
   Dark   fill #121212, blend LINEAR_DODGE
2) 심볼 + 레이블        심볼 #FF0000, 레이블 #FFFFFF (base — 그대로 보이지 않는다)
3) FFFFFF @50%         Light: 흰색 50% 오버레이 / Dark: '000000 @ 50%' 검정 50%
4) Tint (Plus D/L)     fill #0088FF
   Light  노드 blend LINEAR_BURN
   Dark   노드 blend LINEAR_DODGE (fill blend 는 LINEAR_BURN)
```

3·4번이 변경 로그의 *"Adjusted appearance of tinted selected tab to better preserve color contrast"* 에 해당한다. 밝기를 먼저 50% 끌어올린 뒤 tint 를 곱하므로, 짙은 tint 에서도 심볼 형태가 뭉개지지 않는다.

웹 근사:

```css
.tab.selected .tab-content {
  color: #fff;                     /* base */
  mix-blend-mode: normal;
}
.tab.selected .tab-tint {          /* 오버레이 레이어 */
  background: #0088ff;
  mix-blend-mode: multiply;        /* LINEAR_BURN 근사 */
}
.tab.selected .tab-lighten {
  background: rgba(255,255,255,0.5);
}
```

### 4.3 검색 / 트레일링 캡슐

| 상태 | Light | Dark |
|---|---|---|
| `Is Selected=False` | `#1A1A1A` (blend LINEAR_BURN) | `#F5F5F5` (blend LINEAR_DODGE) |
| `Is Selected=True` | pill `#EDEDED` + 심볼 `#0088FF` | pill `#121212` + 심볼 `#0091FF` |

### 4.4 iPad 탭 (텍스트형)

| 상태 | Light | Dark |
|---|---|---|
| 비선택 | `#1A1A1A` | `#8A8A8A` |
| 선택 | pill `#EDEDED` + 레이블 `#0088FF` (Bold) | pill `#121212` + 레이블 `#FFFFFF`, tint `#0091FF` |

### 4.5 글래스 배경 (`Liquid Glass - Regular - Small`, `5584:32505`)

탭바 `BG` 는 공용 글래스 컴포넌트를 인스턴스로 쓴다. 축은 `Mode` × `Active` × `Prominent`.

| 상태 | 구성 |
|---|---|
| `Active=True` | `Fill + Shadow` + `Glass Effect` 두 레이어 (Light 는 4겹 fill: `#000000 @25%`, `#FFFFFF @25%`, `#444444 @60% LINEAR_DODGE` 등) |
| `Active=False` | 자식 레이어 없음. 단일 fill `rgba(116,116,128,0.08)` + `cornerRadius 100` + spread 0.5 `LINEAR_BURN` 드롭섀도 |

탭바 킷 인스턴스는 모두 `Active=True, Prominent=False` 로 배치돼 있다.

---

## 5. 타이포그래피 실측

| 요소 | PostScript | size / lineHeight | letterSpacing |
|---|---|---|---|
| 탭 심볼 (iPhone) | `SFPro-Semibold` | **18 / 28** | 0 |
| 탭 레이블 (iPhone, 선택) | `SFPro-Semibold` | **10 / 12** | **-0.1** |
| 탭 레이블 (iPhone, 비선택) | `SFPro-Semibold` | **10 / 12** | 0 |
| 검색 캡슐 심볼 | `SFPro-Semibold` | 17 / 28 | 0 |
| 탭 레이블 (iPad, 비선택) | `SFPro-Medium` | 15 / 20 | -0.23 |
| 탭 레이블 (iPad, 선택) | `SFPro-Bold` | 15 / 20 | -0.23 |
| iPad Sidebar / Search 심볼 | `SFPro-Medium` | 15 / 20 | 0 |

> 이전 문서의 "caption2 11pt Regular" 은 킷과 다르다. 킷 탭 레이블은 **10pt Semibold** 이고, 선택 여부로 굵기가 바뀌지 않는다 — 바뀌는 것은 letterSpacing(0 → -0.1)과 색 합성뿐이다.

Dynamic Type 스케일링 규칙은 킷에 담겨 있지 않다 — **[측정 불가]**.

---

## 6. 상태

| 상태 | 킷 표현 |
|---|---|
| Default (비선택) | `Selection` pill 없음, 심볼·레이블 `#1A1A1A` / `#F5F5F5` + 블렌드 |
| Selected | `Selection` pill (radius 100, 콘텐츠 +4pt) + 50% 라이트닝 + tint 합성 |
| Minimized | 탭바가 단일 40pt 캡슐로 접히고, 선택 탭 심볼 자리에 **diamond.fill** 이 들어간다. 레이블 노드는 `visible: false` |
| Highlighted (누름) | 킷에 변형 없음 — **[측정 불가]** |
| Disabled | 킷에 변형 없음 — **[측정 불가]** |

### 6.1 Minimized 구조 상세

```
Minimized=True, Type=Default
└ Tab Bar Buttons  (338 × 40, 프레임 폭 채움)
  ├ BG   48 × 48   Liquid Glass Regular Small, Active=True
  └ Tab  40 × 40   Selection(비표시) + Symbol(diamond.fill, tint blue) + Label(비표시)
```

`Type=Search Role` / `Prominent Tab` 의 최소화형은 리딩 diamond 캡슐 40pt + 트레일링 캡슐 40pt 를 `SPACE_BETWEEN`(간격 16 기준, 실제로는 양끝 정렬)으로 배치한다.

---

## 7. 애니메이션

킷은 정적 컴포넌트만 담고 있어 duration·spring 계수는 Figma 에서 나오지 않는다 — **[측정 불가]**. 아래 값은 `../tokens/animations.json` 의 프로젝트 토큰이며 킷 실측이 아니다.

| 파라미터 | 값 (프로젝트 토큰) |
|----------|-----|
| Duration | 0.45s |
| Spring preset | snappy (response 0.3, dampingRatio 0.8) |
| CSS 근사 | `cubic-bezier(0.34, 1.56, 0.64, 1.0)` |
| Corner radius | 100 (pill, 킷 실측) |

킷에서 확인 가능한 기하 사실은 다음 둘뿐이다.

- 선택 pill 은 항상 `cornerRadius: 100` 이며 탭 콘텐츠보다 4pt 넓다 → 이동 애니메이션은 pill 의 x·width 보간으로 표현한다.
- 최소화 전이는 컨트롤 높이 54 → 40, 좌우 패딩 25 → 32, 프레임 95 → 88 의 동시 변화다.

```css
.tab-indicator {
  border-radius: 100px;
  transition:
    transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1.0),
    width 0.45s cubic-bezier(0.34, 1.56, 0.64, 1.0);
}
@media (prefers-reduced-motion: reduce) {
  .tab-indicator { transition: none; }
}
```

---

## 8. 접근성

| 항목 | 요구사항 |
|------|---------|
| 최소 터치 타겟 | 탭 버튼 높이 54pt, 최소화 캡슐 40 × 40 — 최소화 상태는 44pt 미만이므로 히트 영역을 별도로 44pt 이상 확장할 것 |
| ARIA role | `tablist` / `tab` (웹), `UITabBarItem` (iOS) |
| 선택 상태 | `aria-selected` / `accessibilityTraits: .selected` |
| 대비 | 비선택 탭은 블렌드 합성 결과라 배경에 따라 대비가 달라진다. 글래스 뒤 콘텐츠가 밝을 때 기준으로 실측 검증 필요 |
| Minimized diamond | 심볼만 남으므로 `accessibilityLabel` 에 현재 탭 이름을 반드시 제공 |
| 감소된 모션 | pill morph · 최소화 전이 비활성화 |

---

## 9. 프레임워크 구현 참고

### Svelte 5 (웹/Tauri)

```svelte
<script lang="ts">
  type TabBarType = 'default' | 'search-role' | 'prominent-tab';

  let { tabs = [], type = 'default' as TabBarType, minimized = false } = $props();
  let selectedIndex = $state(0);

  // Type 이 default 가 아니면 마지막 탭이 트레일링 캡슐로 빠진다
  const mainTabs = $derived(type === 'default' ? tabs : tabs.slice(0, -1));
  const trailingTab = $derived(type === 'default' ? null : tabs.at(-1));
</script>

<nav class="tab-bar" class:minimized role="tablist">
  <div class="capsule">
    {#each mainTabs as tab, i}
      <button
        role="tab"
        aria-selected={selectedIndex === i}
        class="tab" class:selected={selectedIndex === i}
        onclick={() => (selectedIndex = i)}
      >
        <span class="tab-symbol">{tab.symbol}</span>
        <span class="tab-label">{tab.label}</span>
      </button>
    {/each}
  </div>

  {#if trailingTab}
    <div class="capsule capsule--trailing">
      <button role="tab" class="tab tab--symbol-only" aria-label={trailingTab.label}>
        {trailingTab.symbol}
      </button>
    </div>
  {/if}
</nav>

<style>
  /* 실측: 프레임 95pt = 16 top + 54 control + 25 bottom */
  .tab-bar {
    position: fixed;
    inset-inline: 0;
    bottom: 0;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    padding: 16px 25px 25px;
    pointer-events: none;
  }

  .capsule {
    display: flex;
    align-items: center;
    /* BG 가 콘텐츠보다 각 변 4pt 크다 */
    padding: 4px;
    border-radius: 100px;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    pointer-events: auto;
  }

  .tab {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1px;
    height: 54px;              /* 실측 */
    padding: 6px 8px 7px;      /* 실측 */
    margin-inline: -4px;       /* itemSpacing -8 의 절반씩 */
    color: #1a1a1a;            /* 실측: 비선택 */
    mix-blend-mode: multiply;  /* LINEAR_BURN 근사 */
  }

  .tab-symbol { font-size: 18px; line-height: 28px; font-weight: 600; }
  .tab-label  { font-size: 10px; line-height: 12px; font-weight: 600; }

  .tab.selected {
    mix-blend-mode: normal;
    color: #0088ff;            /* Tint (Plus D) */
    letter-spacing: -0.1px;
  }
  .tab.selected::before {      /* Selection pill: 콘텐츠 +4pt */
    content: '';
    position: absolute;
    inset: 0 -2px;
    border-radius: 100px;
    background: #ededed;
    mix-blend-mode: multiply;
  }

  /* 최소화: 컨트롤 40pt, 좌우 패딩 32pt */
  .tab-bar.minimized { padding: 16px 32px 32px; }
  .tab-bar.minimized .tab { height: 40px; }
  .tab-bar.minimized .tab-label { display: none; }

  @media (prefers-color-scheme: dark) {
    .tab { color: #f5f5f5; mix-blend-mode: screen; }        /* LINEAR_DODGE 근사 */
    .tab.selected::before { background: #121212; mix-blend-mode: screen; }
    .tab.selected { color: #0091ff; }
  }
</style>
```

### SwiftUI (참고용)

```swift
// iOS 27 Native
TabView(selection: $selectedTab) {
  ForEach(tabs) { tab in
    tab.view.tabItem { Label(tab.title, systemImage: tab.icon) }.tag(tab.id)
  }

  // Search Role — 킷의 트레일링 캡슐에 해당
  Tab(role: .search) { SearchView() }
}
// Liquid Glass 배경 · 선택 pill · 최소화 전이는 시스템이 처리
```

---

## 10. 킷과 어긋나 정정한 서술

| 기존 서술 | 킷 실측 | 근거 |
|---|---|---|
| `Separate Search: True/False` 축, 16 variants | `Type: Default / Search Role / Prominent Tab` 축, **24 variants** | `3:70967` `componentPropertyDefinitions` |
| "iOS 27에서 검색이 탭바로 재통합됐다" | 검색은 **분리 캡슐로 유지**. 그 슬롯을 임의 강조 탭에도 쓸 수 있게 일반화된 것이 `Prominent Tab` | `Search Role` / `Prominent Tab` 두 변형의 구조가 동일하고 심볼만 다름 |
| 높이 49pt / 인디케이터 포함 83pt | 프레임 **95pt**(컨트롤 54) / 최소화 **88pt**(컨트롤 40) | 전 24 변형 `absoluteBoundingBox` |
| 탭 최소 너비 64pt | `Tabs` 값에 따라 76.0 / 92.0 / 92.7 / 93.0 / 98.0 / 116.0 / 120.0 — 고정 최소값 없음 | 변형별 실측 |
| 탭 레이블 caption2 11pt Regular / 선택 시 Semibold | **10 / 12, SFPro-Semibold 고정**. 선택 시 letterSpacing 만 0 → -0.1 | `style.fontPostScriptName`, `fontSize` |
| 비선택 색 `#999999` / `#7E7E7E` | `#1A1A1A` (LINEAR_BURN) / `#F5F5F5` (LINEAR_DODGE) | `fills` + `blendMode` |
| Liquid Glass 인디케이터 배경 `rgba(116,116,128,0.08)` + `blur(7px)` | 선택 pill 은 `#EDEDED` LINEAR_BURN / `#121212` LINEAR_DODGE. `rgba(116,116,128,0.08)` 은 글래스의 **Active=False** (비활성 창) 폴백 값 | `_Tab Bar Button` 및 `5584:32505` |
| 탭바 배경 `#ffffff` + blur, 상단 구분선 존재 | 전폭 배경도 구분선도 없다. 캡슐만 떠 있고 바깥은 투명 | 24 변형 모두 루트 fill 없음, 구분선 노드 없음 |
| iPad Tab Bar = 좌측 수직 배치 | iPad Tab Bar 는 **수평 44pt 캡슐**, Sidebar 버튼 + `Buttons` SLOT + Search 버튼 구성. 상단 툴바(`Toolbar - Top - iPad`, `Tab Bar=True`)에 삽입된다 | `2524:7957`, `5561:41165` |
| `_Tab Bar Button - iPhone - Text` 라는 이름 | 실제 이름은 `_Tab Bar Button - iPhone` (Text 접미사 없음) | `5735:65307` |
| Search 버튼의 선택 축 이름 `Selected` | 실제로는 `Is Selected` | `5735:65306` |
