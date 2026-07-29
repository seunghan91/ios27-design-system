# Toolbar — iOS 27 컴포넌트 스펙

> **Source of truth**
> Measured from Apple's official iOS 27 UI Kit (Figma community file 1651309003795292092, kit 27.0.2) on 2026-07-29.
> File key `1he05dQDLN4F7TH3bAB3uk` · page `Toolbars` = node `507:25993` · 파일명 `iOS and iPadOS 27 (Community)`.
> 수치는 REST `/v1/files/{key}/nodes` 응답의 `absoluteBoundingBox` · auto-layout 속성 · `fills` · `style` 실측값이다.
> 킷에 없거나 REST로 확인 불가한 항목은 **[측정 불가]** 로 표기한다.

> **References**
> - Tokens: `../tokens/colors.json`, `../tokens/spacing.json`, `../tokens/animations.json`
> - Inventory: `../../figma-ios27-pages.md`
> - Parent: `../PLAN.md`

---

## 1. Overview

킷 설명문 원문: *"A toolbar provides convenient access to frequently used commands, controls, navigation, and search."*

iOS 27 킷의 툴바는 전폭 바가 아니다. 툴바 컴포넌트 자체는 투명한 레이아웃 컨테이너이고, **글래스는 개별 버튼·검색 필드·페이지 컨트롤 단위의 캡슐**에만 붙는다. 모든 캡슐은 공용 컴포넌트 `Liquid Glass - Regular - Small` (`5584:32505`) 을 `BG` 인스턴스로 참조한다.

| 항목 | 값 |
|------|-----|
| **Toolbar - Top - iPhone** | `1:54472` — COMPONENT_SET, **5 variants** |
| **Toolbar - Bottom - iPhone** | `4:55732` — COMPONENT_SET, **6 variants** |
| **Toolbar - Top - iPad** | `5561:41165` — COMPONENT_SET, **8 variants** |
| **Toolbar - Bottom - iPad** | `8515:13163` — **COMPONENT (단일)**, 500 × 58 |
| **Toolbar - Top - Sheet** | `5726:33474` — COMPONENT_SET, 5 variants (**Sheets 페이지 소속**, Toolbars 페이지 아님) |
| **섹션 그룹** | `507:25993` — Toolbars |

### 1.1 내부 컴포넌트 (실측 variant 수)

| 컴포넌트 | Node | Variants | 축 |
|---|---|---|---|
| `_Back Bar Button Item` | `5431:813` | 4 | `Mode` × `State` (Default/Disabled) + `Show Title` bool |
| `_Button - Text` | `5429:6984` | 8 | `Mode` × `State` (Default/Tinted/Selected/Disabled) |
| `_Button - Text - Prominent` | `10479:19510` | 4 | `Mode` × `State` (Default/Disabled) |
| `_Button - Symbol` | `5426:2003` | 8 | `Mode` × `State` |
| `_Button - Symbol - Prominent` | `10479:19527` | 4 | `Mode` × `State` |
| `_Buttons - Top` | `5720:29596` | **6** | `Type` (Symbol-Prominent/Symbol/Button Group/Text/Text-Prominent/Back) + `Buttons` SLOT |
| `_Button - Bottom` | `5720:47981` | **5** | `Type` (Back 없음) + `Buttons` SLOT |
| `_Search - Top` | `5720:33677` | 6 | `Mode` × `State` (Placeholder/Value/Typing) |
| `_Search - Bottom` | `5720:33170` | 6 | 동일 |
| `_Search Accessory` | `5573:24624` | 2 | `Show Filters` |
| `_Segmented Control Button` | `5573:24524` | 4 | `Mode` × `Selected` |
| `_Toolbar page control` | `5704:38375` | **35** | `Dots` (2~8+) × `Selection` (1~8) |
| `_Page Dots` | `5811:30646` | 4 | `Mode` × `Selected` |
| `_Title - Large Title` / `- Body` / `- Subheadline` | `5827:57551` / `57554` / `57557` | 2 each | `Mode` |
| `_Subtitle - Caption` / `- Subheadline` | `5827:57563` / `57560` | 2 each | `Mode` |

### 1.2 27.0.x 변경 사항 (변경 로그 대조)

변경 로그 항목은 하나뿐이다: *"Added active / inactive (window state) appearance property."*

**확인.** 다만 프로퍼티는 툴바 컴포넌트 세트가 아니라 **툴바가 참조하는 공용 글래스 컴포넌트**에 있다.

- `Liquid Glass - Regular - Small` (`5584:32505`) 의 축이 `Mode` × **`Active`** × `Prominent` 로 확장됐다.
- Toolbars 페이지 안에서 이 `Active` 프로퍼티를 갖는 `BG` 인스턴스는 **81개** — 상·하단 툴바 버튼, 검색 필드, 버튼 그룹, 페이지 컨트롤, iPad 상단 툴바 내장 탭바 전부.
- 킷 배치 상태는 전부 `Active=True`. `Active=False` 로 바꾸면 창 비활성 외관이 된다.
- `Toolbar - Top - iPhone` / `- iPad` / `- Bottom - iPhone` 의 `componentPropertyDefinitions` 자체에는 `Active` 가 **없다.** 창 상태는 툴바 인스턴스가 아니라 그 안의 `BG` 인스턴스에서 전환한다.

`Active` 두 상태의 실측 차이:

| | `Active=True` | `Active=False` |
|---|---|---|
| 자식 레이어 | `Fill + Shadow` + `Glass Effect` | **없음** |
| 노드 fill | (레이어에 분산) | `rgba(116,116,128,0.08)` 단색 |
| `cornerRadius` | 1000 (레이어) | 100 |
| effects | 레이어별 | `DROP_SHADOW` `#EBEBEB`, blend `LINEAR_BURN`, radius 0, spread 0.5 |

즉 **비활성 창에서는 글래스의 스페큘러·섀도 레이어가 통째로 빠지고, 평평한 quaternary fill 캡슐 + 헤어라인 링만 남는다.**

`Prominent=True` 는 별개 축이다. `White Backing`(불투명도 0.94) + `Tint`(blend `LINEAR_BURN`, `#0088FF`) 레이어가 추가된다.

---

## 2. Variants

### 2.1 Toolbar - Top - iPhone (`1:54472`) — 5 variants

| 프로퍼티 | 타입 | 값 |
|---|---|---|
| `Show Subtitle#5561:8` | BOOLEAN | 기본 `true` |
| `Leading#10464:71` | **SLOT** | |
| `Trailing#10464:77` | **SLOT** | |
| `Style` | VARIANT | `Default`, `Inline Large`, `Large Title`, `Title 2 Line`, `Title 2 Line Left` |

| Style | 프레임 | 구성 |
|---|---|---|
| `Default` | 402 × **54** | Leading SLOT · Spacer 8 · Trailing SLOT · 중앙 Title (Semibold 17) |
| `Inline Large` | 402 × **54** | Large Title 텍스트(Bold 34) + Trailing 버튼, itemSpacing 5 |
| `Large Title` | 402 × **125** | Controls 44 + 여백 10 + Title/Subtitle 61 + 하단 10 |
| `Title 2 Line` | 402 × **54** | Leading/Trailing SLOT + 중앙 2줄 타이틀(15/12) |
| `Title 2 Line Left` | 402 × **54** | 2줄 타이틀 좌측 정렬 |

공통: padding L/R **16**, padding bottom **10**, 컨트롤 행 **44**.

> 기존 문서의 `Style=Large Title + Search / Inline / Inline + Search / Search Only` 5종은 킷에 없다.

### 2.2 Toolbar - Bottom - iPhone (`4:55732`) — 6 variants

| 프로퍼티 | 타입 | 값 |
|---|---|---|
| `Buttons Leading#10464:54` | **SLOT** | |
| `Buttons Trailing#10464:61` | **SLOT** | |
| `Type` | VARIANT | `Buttons`, `Buttons + Page Dots`, `Search`, `Search with Focus`, `Search + Trailing Item`, `Search + Leading Item` |

**전 변형 프레임 402 × 84.** padding L/R **28**, top **4**, bottom **32**, 컨트롤 높이 **48**.

| Type | 구성 |
|---|---|
| `Buttons` | Leading SLOT + Trailing SLOT (각 48pt 캡슐, 그룹 내 간격 12) |
| `Buttons + Page Dots` | 리딩 48 + 페이지 컨트롤 캡슐 88 × 48 + 트레일링 48 |
| `Search` | 검색 필드 **346 × 48** 단독 |
| `Search with Focus` | 검색 286 + 간격 12 + 버튼 48 |
| `Search + Trailing Item` | 검색 286 + 12 + 버튼 48 |
| `Search + Leading Item` | 버튼 48 + 12 + 검색 286 |

> 기존 문서의 `Style=Default / Tab Bar / Segmented / Page Control / Text Buttons / Icon Buttons` 는 킷에 없다.

### 2.3 Toolbar - Top - iPad (`5561:41165`) — 8 variants

| 프로퍼티 | 타입 | 값 |
|---|---|---|
| `Show Subtitle#5561:8` | BOOLEAN | 기본 `true` |
| `Show Search#5573:19` | BOOLEAN | 기본 `false` |
| `Leading#10464:83` / `Trailing#10464:92` | **SLOT** | |
| `Style` | VARIANT | `Title 2 Line`, `Title 2 Line Left`, `Compact Large`, `Large Title` |
| `Tab Bar` | VARIANT | `True`, `False` |

8 = **Style 4 × Tab Bar 2**. 기존 문서의 "버튼 구성 × 검색바 포함 여부" 8종은 킷과 다르다.

| Style | `Tab Bar=False` | `Tab Bar=True` |
|---|---|---|
| `Compact Large` | 820 × **54** | 820 × **54** |
| `Large Title` | 820 × **131** | 820 × **131** |
| `Title 2 Line Left` | 820 × **54** | 820 × **98** |
| `Title 2 Line` | 820 × **54** | 820 × **103** |

공통: padding L/R **10**, padding bottom **10**, Controls 행 **44**, Leading/Trailing SLOT 내부 간격 **12**.

`Tab Bar=True` 는 `Tab Bar - iPad` (`2524:7957`, 491 × 44) 인스턴스를 툴바 안에 삽입한다. iPad 탭바가 별도 하단 바가 아니라 **상단 툴바에 들어가는** 구조라는 뜻이다.

### 2.4 Toolbar - Bottom - iPad (`8515:13163`) — 단일 COMPONENT

| 항목 | 값 |
|---|---|
| 프레임 | 500 × **58** |
| padding | L/R **10**, top **4**, bottom **10** |
| SLOT | `Buttons Leading` · `Buttons Center` · `Buttons Trailing` (각 44pt, 내부 간격 12) |

COMPONENT_SET 이 아니라 변형 없는 단일 컴포넌트다.

### 2.5 Toolbar - Top - Sheet (`5726:33474`)

`Style` = `Default`, `Compact Large`, `Large Title`, `Title 2 Line`, `Title 2 Line Left` (5) + `Mode` = `Light` 만 + `Show Subtitle` bool.

> 기존 문서의 `Title Only / Title + Subtitle / Title + Actions / Grabber + Title / Grabber Only` 는 킷에 없다. 또한 이 컴포넌트는 **Toolbars 페이지에 없다** — Sheets 페이지 소속이므로 `507:25993` 조회로는 나오지 않는다.

---

## 3. Dimensions (실측)

기준 아트보드: iPhone 402pt, iPad 820pt.

### 3.1 높이 요약

| 컴포넌트 | 프레임 높이 | 컨트롤 높이 | padding H | padding bottom |
|---|---|---|---|---|
| Top - iPhone (Large Title 외) | **54** | 44 | 16 | 10 |
| Top - iPhone (`Large Title`) | **125** | 44 (+ 타이틀 61) | 16 | 10 |
| Bottom - iPhone (전 변형) | **84** | **48** | **28** | **32** |
| Top - iPad (`Compact Large` / `Title 2 Line*` @ TabBar=False) | **54** | 44 | 10 | 10 |
| Top - iPad (`Large Title`) | **131** | 44 (+ 타이틀 67) | 10 | 10 |
| Top - iPad (`Title 2 Line Left` @ TabBar=True) | **98** | 44 | 10 | 10 |
| Top - iPad (`Title 2 Line` @ TabBar=True) | **103** | 44 | 10 | 10 |
| Bottom - iPad | **58** | 44 | 10 | 10 |

> 기존 문서의 44 / 96 / 50 / 52 / 56pt 값은 어느 것도 킷과 맞지 않는다.

### 3.2 버튼 캡슐

| 항목 | Top (iPhone·iPad) | Bottom (iPhone) | Bottom (iPad) |
|---|---|---|---|
| 캡슐 크기 | 44 × 44 | **48 × 48** | 44 × 44 |
| `cornerRadius` | **296** | 296 | 296 |
| 캡슐 내부 padding L/R | 4 (심볼) / 2 (텍스트) | **6** | 4 |
| 심볼 슬롯 | 36 × 36 | 36 × 36 | 36 × 36 |
| 그룹 내 버튼 간격 | 12 | 12 | 12 |
| 캡슐 내 아이템 간격 | 20 (심볼) / 12 (텍스트) | 18 | 20 |
| 텍스트 버튼 내부 padding L/R | 8 | 8 | 8 |
| 텍스트 버튼 폭 (`Label` 기본) | 57 × 36 | 69 × 48 | — |
| 버튼 그룹 (2개 묶음) | 160 × 44, padding L/R 6 | 164 × 48 | — |

### 3.3 검색 필드

| 항목 | Top | Bottom (iPhone) |
|---|---|---|
| 높이 | **44** | **48** |
| `cornerRadius` | 296 | 296 |
| padding | L 11 / R 10 | L 11 / R 10 |
| 아이템 간격 | 4 | 4 |
| 폭 (단독) | 190 (컴포넌트 기본) / 180 (iPad 툴바 내) | **346** |
| 폭 (버튼 1개 동반) | — | **286** (+ 간격 12 + 버튼 48) |
| 구성 | 돋보기 · 텍스트 · 클리어(`U+1002B0`) | 동일 |

`_Search Accessory` (`5573:24624`) 는 820 × 44, `Show Filters=True` 일 때 세그먼티드 컨트롤이 붙는다.

### 3.4 페이지 컨트롤

| 항목 | 값 |
|---|---|
| 캡슐 (Dots=3) | **88 × 48**, `cornerRadius` 50 |
| padding | L/R 24, T/B 20 |
| 도트 | **8 × 8**, 간격 8 |
| 캡슐 폭 (Dots 2~8+) | 72 / 88 / 104 / 120 / 136 / 152 / 168 |

→ 도트 1개당 폭 **+16**.

### 3.5 세그먼티드 컨트롤 버튼

| 항목 | 값 |
|---|---|
| 크기 | 126 × 36 |
| 선택 인디케이터 (`Selection`) | **134 × 36** (버튼보다 8pt 넓음), blend `LINEAR_BURN`, fill `#767680 @12%` |

---

## 4. 타이포그래피 (실측)

| 요소 | PostScript | size / lineHeight | letterSpacing |
|---|---|---|---|
| Large Title (`_Title - Large Title`) | **`SFPro-Bold`** | **34 / 41** | 0.4 |
| Inline Title (`Style=Default`) | `SFPro-Semibold` | 17 / 22 | -0.43 |
| 2줄 타이틀 — Title | `SFPro-Semibold` | **15 / 20** | -0.23 |
| 2줄 타이틀 — Subtitle | `SFPro-Medium` | **12 / 16** | 0 |
| Large Title Subtitle | `SFPro-Medium` | 15 / 20 | -0.23 |
| 툴바 버튼 (텍스트·심볼) | **`SFPro-Medium`** | **17 / 20.29** | 0 |
| 검색 필드 텍스트 | `SFPro-Medium` | 17 / 20.29 | 0 |
| 세그먼티드 레이블 | `SFPro-Medium` | 15 / 20 | 0 |
| iPad 탭 레이블 (툴바 내장 탭바) | `SFPro-Medium` | 15 / 20 | -0.23 |

> 두 가지 정정.
> 1. **Large Title 은 Regular 가 아니라 Bold 다.** 킷에는 `SFPro-Bold` 하나만 있고 "Regular 34pt / Emphasized Bold" 구분이 없다.
> 2. **버튼 텍스트는 Body 17 Regular 가 아니라 `SFPro-Medium` 17 / 20.29 다.**

Dynamic Type 스케일 규칙은 킷에 없다 — **[측정 불가]**.

---

## 5. 색상 (실측 · Light 모드 해석값)

### 5.1 `_Button - Text` / `_Button - Symbol` (`State` 4종)

| State | fill | 노드 blend | 배경 |
|---|---|---|---|
| `Default` | `#1A1A1A` | `LINEAR_BURN` | 없음 |
| `Tinted` | **`#0088FF`** | `LINEAR_BURN` | 없음 |
| `Selected` | 텍스트 `#FFFFFF` | `PASS_THROUGH` | **컴포넌트 fill `#0088FF`** |
| `Disabled` | `#BFBFBF` | `LINEAR_BURN` | 없음 |

### 5.2 Prominent 버튼

| State | fill | 노드 blend |
|---|---|---|
| `Default` | `#F5F5F5` | `LINEAR_DODGE` (fill blend `LINEAR_BURN`) |
| `Disabled` | `#404040` | `LINEAR_DODGE` |

배경은 `Liquid Glass - Regular - Small` 의 `Prominent=True`: `White Backing` opacity 0.94 + `Tint` `#0088FF` blend `LINEAR_BURN`.

### 5.3 세그먼티드 컨트롤

| 상태 | 레이블 | 인디케이터 |
|---|---|---|
| `Selected=False` | `#727272` | — |
| `Selected=True` | `#1A1A1A` | `#767680 @12%`, blend `LINEAR_BURN` |

### 5.4 글래스 배경 `Liquid Glass - Regular - Small` (`5584:32505`)

| 변형 | 레이어 |
|---|---|
| `Light, Active=True, Prominent=False` | `Fill + Shadow` — 4겹 fill (`#000000 @25%`, `#FFFFFF @25%`, `#444444 @60% LINEAR_DODGE`, …) + `Glass Effect` (`#000000 @0.4%`) |
| `Dark, Active=True, Prominent=False` | `Fill + Shadow` — `#999999 @17%`, blend `LUMINOSITY` + `Glass Effect` |
| `*, Active=True, Prominent=True` | `Fill + Shadow` + `White Backing` (opacity 0.94) + `Tint` (`#0088FF`, `LINEAR_BURN`) + `Glass Effect` |
| `*, Active=False, *` | **자식 없음.** fill `rgba(116,116,128,0.08)`, `cornerRadius 100`, `DROP_SHADOW` `#EBEBEB` `LINEAR_BURN` spread 0.5 |

> 기존 문서의 "toolbar 배경 `rgba(255,255,255,0.85)` + `blur(12px)` + 하단 하이라인 구분선" 은 킷에 없다. 툴바 컨테이너에는 fill 도 stroke 도 없고, 글래스는 개별 캡슐에만 붙는다.

Dark 모드 텍스트 색은 대부분 변수 바인딩이라 REST 해석값으로는 Light 값만 나온다 — Dark 정확값은 **[측정 불가]** (§5.1~5.3 은 Light 기준).

---

## 6. 상태 전환

### 6.1 버튼 상태

`_Button - Text` / `_Button - Symbol` 이 정의하는 상태는 **Default / Tinted / Selected / Disabled** 4종이다. Prominent 계열은 Default / Disabled 2종.

> 기존 문서의 `Bold`, `Destructive`, `Highlighted(opacity 0.4)` 는 킷에 없다 — **[측정 불가]**. 특히 destructive(빨강) 변형은 툴바 버튼 컴포넌트에 존재하지 않는다.

### 6.2 창 활성 / 비활성

```
Active=True  →  Active=False
  Fill + Shadow 레이어 제거
  Glass Effect 레이어 제거
  단색 fill rgba(116,116,128,0.08) + spread 0.5 헤어라인 링만 남음
```

웹 근사:

```css
.toolbar-capsule {
  border-radius: 100px;
  backdrop-filter: blur(12px) saturate(180%);
  background: rgba(255, 255, 255, 0.25);
  box-shadow: 0 0 0 0.5px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.08);
}
/* 창 비활성 */
.window-inactive .toolbar-capsule {
  backdrop-filter: none;
  background: rgba(116, 116, 128, 0.08);
  box-shadow: 0 0 0 0.5px rgba(235, 235, 235, 1);
}
```

### 6.3 Large Title 축소

킷은 `Large Title` (125pt) 과 `Default` (54pt) 를 각각 별개 변형으로만 담는다. 두 상태 사이의 전이 곡선·duration 은 킷에 없다 — **[측정 불가]**.
확인 가능한 기하 사실: iPhone 기준 **125 → 54**, iPad 기준 **131 → 54**.

---

## 7. 애니메이션

킷은 정적 컴포넌트만 담고 있어 모든 시간·이징 값은 **[측정 불가]**. 아래는 `../tokens/animations.json` 의 프로젝트 토큰이며 Apple 킷 실측이 아니다.

| 파라미터 | 값 (프로젝트 토큰) |
|----------|-----|
| Large Title 축소 duration | 0.3s |
| Easing | `appleEaseOut` — `cubic-bezier(0.0, 0, 0.6, 1.0)` |
| 버튼 tap 피드백 | opacity 0.1s |

```css
.toolbar { transition: height 0.3s cubic-bezier(0.0, 0, 0.6, 1.0); }
@media (prefers-reduced-motion: reduce) {
  .toolbar { transition: none; }
}
```

---

## 8. 접근성

| 항목 | 요구사항 |
|------|---------|
| 최소 터치 타겟 | 상단 44 × 44, 하단 iPhone **48 × 48** — 모두 충족 |
| Back 버튼 | `_Back Bar Button Item` 은 `Show Title=false` 가 기본(심볼 단독) → `accessibilityLabel` 필수 |
| Disabled 표현 | 색(`#BFBFBF`)만으로 구분한다. `aria-disabled` / `isEnabled=false` 를 반드시 병행 |
| Selected 버튼 | tint 배경 + 흰 글자 — `aria-pressed` 로 상태를 노출 |
| 대비 | `Tinted` `#0088FF` on 글래스 → 배경 의존. 실측 검증 필요 |
| VoiceOver 순서 | Leading SLOT → Title → Trailing SLOT |
| 페이지 컨트롤 | 도트 8 × 8 은 터치 타겟 미달 — 캡슐(88 × 48) 전체를 스와이프 타겟으로 둔다 |

---

## 9. 프레임워크 구현 참고

### Svelte 5 (웹/Tauri)

```svelte
<script lang="ts">
  type TopStyle = 'default' | 'inline-large' | 'large-title' | 'title-2-line' | 'title-2-line-left';
  let { title, subtitle = '', style = 'default' as TopStyle } = $props();
</script>

<header class="toolbar toolbar--top" data-style={style} role="banner">
  <div class="controls">
    <div class="slot slot--leading"><slot name="leading" /></div>
    <div class="spacer"></div>
    <div class="slot slot--trailing"><slot name="trailing" /></div>
    {#if style === 'default'}<h1 class="title-inline">{title}</h1>{/if}
  </div>

  {#if style === 'large-title'}
    <div class="title-block">
      <h1 class="title-large">{title}</h1>
      {#if subtitle}<p class="subtitle">{subtitle}</p>{/if}
    </div>
  {/if}
</header>

<style>
  /* 실측: Default 54pt = 컨트롤 44 + 하단 10 */
  .toolbar--top {
    display: flex;
    flex-direction: column;
    padding: 0 16px 10px;
    background: none;          /* 컨테이너에 fill 없음 */
    border: none;              /* 구분선 없음 */
  }
  .controls { display: flex; align-items: center; height: 44px; }
  .spacer { width: 8px; flex: 1; }
  .slot { display: flex; gap: 10px; }

  .title-inline {
    position: absolute; left: 50%; transform: translateX(-50%);
    font-family: 'SF Pro', -apple-system, system-ui, sans-serif;
    font-size: 17px; line-height: 22px; font-weight: 600; letter-spacing: -0.43px;
  }

  /* Large Title: 125pt = 44 + 10 + 61 + 10 */
  .toolbar--top[data-style='large-title'] { gap: 10px; }
  .title-large { font-size: 34px; line-height: 41px; font-weight: 700; letter-spacing: 0.4px; }
  .subtitle    { font-size: 15px; line-height: 20px; font-weight: 500; letter-spacing: -0.23px; }

  /* 버튼 캡슐 — 글래스는 여기에만 */
  :global(.toolbar-button) {
    display: inline-flex; align-items: center; justify-content: center;
    width: 44px; height: 44px; padding: 0 4px;
    border: none; border-radius: 100px;
    backdrop-filter: blur(12px) saturate(180%);
    -webkit-backdrop-filter: blur(12px) saturate(180%);
    background: rgba(255, 255, 255, 0.25);
    color: #1a1a1a;
    font-family: 'SF Pro', -apple-system, system-ui, sans-serif;
    font-size: 17px; line-height: 20.29px; font-weight: 500;
  }
  :global(.toolbar-button[data-state='tinted'])   { color: #0088ff; }
  :global(.toolbar-button[data-state='selected']) { background: #0088ff; color: #fff; backdrop-filter: none; }
  :global(.toolbar-button[data-state='disabled']) { color: #bfbfbf; }
</style>
```

```css
/* 하단 툴바 — 실측: 84pt = 4 + 48 + 32, padding H 28 */
.toolbar--bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 28px 32px;
  background: none;
}
.toolbar--bottom .toolbar-button { width: 48px; height: 48px; padding: 0 6px; }
.toolbar--bottom .search-field {
  flex: 1;
  height: 48px;
  padding: 0 10px 0 11px;
  border-radius: 100px;
  display: flex;
  align-items: center;
  gap: 4px;
}
/* 페이지 컨트롤: 88 × 48 (도트 3개), 도트당 +16 */
.page-control {
  height: 48px;
  padding: 20px 24px;
  border-radius: 50px;
  display: flex;
  gap: 8px;
}
.page-control .dot { width: 8px; height: 8px; border-radius: 50%; }
```

### SwiftUI (참고용)

```swift
NavigationStack {
  ContentView()
    .navigationTitle("Title")
    .navigationSubtitle("Subtitle")          // 킷의 2줄 타이틀 / Large Title Subtitle
    .toolbar {
      ToolbarItem(placement: .topBarLeading)  { Button("Back") { dismiss() } }
      ToolbarItem(placement: .topBarTrailing) { Button { } label: { Image(systemName: "plus") } }
      ToolbarItem(placement: .bottomBar)      { Button { } label: { Image(systemName: "square.and.arrow.up") } }
    }
}
// Liquid Glass 캡슐 · 창 활성/비활성 외관은 시스템이 처리
```

---

## 10. 킷과 어긋나 정정한 서술

| 기존 서술 | 킷 실측 | 근거 |
|---|---|---|
| Top - iPhone Style = Large Title / Large Title+Search / Inline / Inline+Search / Search Only | `Default` / `Inline Large` / `Large Title` / `Title 2 Line` / `Title 2 Line Left` | `1:54472` `componentPropertyDefinitions` |
| Top - iPhone 높이 44pt / Large Title 96pt | **54pt** / Large Title **125pt** | 5개 변형 `absoluteBoundingBox` |
| Bottom - iPhone Style = Default / Tab Bar / Segmented / Page Control / Text Buttons / Icon Buttons | `Type` = `Buttons` / `Buttons + Page Dots` / `Search` / `Search with Focus` / `Search + Trailing Item` / `Search + Leading Item` | `4:55732` |
| Bottom - iPhone 높이 44pt, padding H 16 | **84pt** (컨트롤 **48**), padding H **28**, bottom **32** | 6개 변형 실측 |
| Top - iPad 8종 = 버튼 구성 × 검색바 포함 여부, 높이 50/52pt | 8 = `Style` 4 × `Tab Bar` 2. 높이 **54 / 98 / 103 / 131** | `5561:41165` |
| Bottom - iPad 언급 없음 | `8515:13163` 단일 COMPONENT, **500 × 58**, 3개 SLOT | 페이지 자식 목록 |
| Top - Sheet 5종 = Title Only / Grabber … | `Style` = `Default` / `Compact Large` / `Large Title` / `Title 2 Line` / `Title 2 Line Left`. **Toolbars 페이지 소속 아님** (Sheets) | `5726:33474` |
| Large Title = 34pt Regular (Emphasized 시 Bold) | **`SFPro-Bold` 단일**, 34 / 41, ls 0.4 | `5827:57551` |
| 버튼 텍스트 = Body 17 Regular | **`SFPro-Medium` 17 / 20.29** | `5429:6984` `style` |
| 버튼 상태 = Default / Bold / Destructive / Disabled / Highlighted | **Default / Tinted / Selected / Disabled** (Prominent 는 Default / Disabled) | `5429:6984`, `5426:2003`, `10479:19510` |
| Destructive 버튼 `#ff383c` | 툴바 버튼 컴포넌트에 destructive 변형 없음 | 위와 동일 |
| Toolbar 배경 `rgba(255,255,255,0.85)` + `blur(12px)` + 하단 구분선 | 툴바 컨테이너는 fill·stroke 없음. 글래스는 **버튼/검색/페이지컨트롤 캡슐에만** | 전 변형 루트 노드 `fills: []` |
| `_Buttons - Top` 10 variants / `_Button - Bottom` 9 variants | **6 / 5** | `5720:29596`, `5720:47981` |
| 변경 로그 "active / inactive 프로퍼티" 위치 미상 | 툴바 세트가 아니라 공용 `Liquid Glass - Regular - Small` (`5584:32505`) 의 `Active` 축. Toolbars 페이지 내 `BG` 인스턴스 81곳이 이를 참조 | 인스턴스 `componentProperties` 스캔 |
