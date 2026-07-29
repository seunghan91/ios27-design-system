# Search Field — iOS 27 컴포넌트 스펙

> **References**
> - Tokens: `../tokens/colors.json`, `../tokens/spacing.json`, `../tokens/animations.json`
> - Inventory: `../../figma-ios27-pages.md`
> - Parent: `../PLAN.md`
> - 관련 스펙: `./text-field.md`, `./toolbar.md`, `./tab-bar.md`, `./segmented-control.md`
> - Liquid Glass 가이드: `../../../../skills/ios27-design/references/glass-legibility.md`
> - Figma: n/a (HIG 파생 컴포넌트 — 추출된 Figma 키트에 별도 Search 노드 없음)

---

## 1. Overview

iOS 27의 표준 **Search Field**(검색 필드 / Search Bar). 콘텐츠를 빠르게 필터링·탐색하기 위한 둥근(rounded) 검색 막대로, `UISearchBar` / `UISearchController` 및 SwiftUI `.searchable(text:)`를 베이스로 한다. 좌측에 `magnifyingglass` 글리프, 우측에 입력 내용이 있을 때 나타나는 clear 버튼, 그리고 포커스 시 우측에 슬라이드 인하는 선택적 Cancel 버튼으로 구성된다. 필요 시 검색 범위를 좁히는 **Scope Bar**(segmented control)가 검색 필드 하단에 붙는다.

검색 필드는 일반 Text Field(`./text-field.md`)와 시각적으로 유사하지만 다음이 다르다:
- 기본 배경이 흰색/시스템 배경이 아니라 **시스템 그레이 fill**(`fills.tertiary`)이다.
- 테두리가 없다(포커스 시에도 파란 테두리 대신 배경 채움 유지).
- 좌측 magnifyingglass 글리프가 항상 표시된다.
- 입력 텍스트 자리표시자가 보통 가운데 정렬로 시작했다가 포커스 시 좌측 정렬로 이동(클래식 `UISearchBar` 동작; 시스템·컨텍스트에 따라 좌측 고정일 수 있음).

iOS 27에서는 검색 필드가 두 가지 맥락에서 등장한다:
1. **Navigation bar / inline 배치** — 리스트·테이블 상단(`searchable` 기본 위치)에 놓이는 불투명에 가까운 검색 막대.
2. **Liquid Glass 검색 필드** — 화면 하단의 **floating bottom bar**(tab bar 옆 또는 독립 캡슐)에 올라가는 반투명 Liquid Glass 소재 검색 막대. iOS 27 디자인 언어의 핵심 변화로, 검색을 엄지 도달 영역(하단)에 두기 위한 패턴이다.

- **UIKit 클래스**: `UISearchBar`, `UISearchController`, `UISearchTextField`
- **SwiftUI**: `.searchable(text:)`, `.searchable(text:placement:)`, `.searchScopes(_:scopes:)`

---

## 2. Dimensions

> ⚠️ Apple은 검색 필드의 정확한 높이·corner radius·패딩을 공개 수치로 명시하지 않는다. 아래 값은 iOS 시스템 검색 막대의 관찰된(observed) 렌더링과 HIG 일반 가이드(최소 44pt 터치 타겟)에 기반한 **근사값**이며, 웹 렌더링을 위한 토큰화 목적이다. 픽셀 단위 정합이 필요하면 현재 iOS 빌드에서 직접 측정해야 한다.

### 검색 막대(rounded search bar)

| 속성 | 값 | 비고 |
|------|-----|------|
| 높이(시각적 채움) | ~36 pt | system search bar 관찰값 (근사). 터치 타겟은 ↓ 참조 |
| 터치 타겟 높이 | ≥ 44 pt | HIG 최소 — 시각 높이 36pt + 상하 hit slop으로 확보 |
| Corner radius | ~10 pt | 둥근 막대 (근사). Liquid Glass 변형은 capsule(=height/2)일 수 있음 |
| 가로 패딩(컨테이너) | 16 pt | iPhone safe-area 좌우 마진 |
| 내부 좌측 인셋(글리프→텍스트) | ~8 pt | magnifyingglass 글리프와 텍스트 사이 간격 (근사) |
| 내부 가로 패딩 | ~8 pt (좌우) | 막대 내부 콘텐츠 여백 (근사) |
| magnifyingglass 글리프 | ~15–17 pt | SF Symbol, `labels.secondary` 틴트 |
| clear 버튼 | ~17 pt | SF Symbol `xmark.circle.fill` |

### Scope Bar (선택적)

| 속성 | 값 |
|------|-----|
| 위치 | 검색 막대 바로 아래 |
| 컨트롤 | Segmented control (→ `./segmented-control.md`) |
| 상단 간격 | ~8–11 pt (근사) |

```
검색 막대 레이아웃 (근사):
┌──────────────────────────────────────────────────────────┐
│ 16pt │ 🔍 8pt [placeholder / 입력 텍스트]   ⓧ │ 16pt │   ~36pt 높이
└──────────────────────────────────────────────────────────┘
포커스 시 (Cancel 노출):
┌────────────────────────────────────────┐  ┌────────┐
│ 🔍 [입력 텍스트…]                    ⓧ │  │ Cancel │
└────────────────────────────────────────┘  └────────┘
```

---

## 3. Anatomy

| 파트 | 설명 | 토큰 / 심볼 |
|------|------|-------------|
| 컨테이너(track) | 둥근 그레이 막대 | `fills.tertiary` (시스템 그레이 검색 fill) |
| Leading 글리프 | 항상 표시되는 돋보기 | SF Symbol `magnifyingglass`, `labels.secondary` |
| Placeholder | "검색" 등 안내 텍스트 | `labels.tertiary` |
| 입력 텍스트 | 사용자 입력 | `labels.primary` |
| Clear 버튼(trailing) | 입력 있을 때 출현 | SF Symbol `xmark.circle.fill`, `labels.tertiary` |
| Cancel 버튼 | 포커스 시 우측 슬라이드 인(선택) | 텍스트 버튼, `accents.blue` |
| Scope Bar | 검색 범위 segmented control(선택) | → `./segmented-control.md` |
| 음성검색 글리프 | `mic.fill`(선택, 일부 컨텍스트) | SF Symbol, `labels.secondary` |

---

## 4. Placement (배치)

### 4.1 Navigation bar / Inline (기본)

- SwiftUI `.searchable(text:)`의 기본 배치는 콘텐츠(List/Table) 상단이다. iOS에서는 스크롤 위치에 따라 navigation bar 영역에 검색 막대가 자동으로 결합·표시된다.
- `placement:` 파라미터로 명시 제어:
  - `.navigationBarDrawer(displayMode: .always)` — 항상 navigation bar 아래 노출.
  - `.navigationBarDrawer(displayMode: .automatic)` — 스크롤로 숨김/노출(기본 동작).
  - `.toolbar` — 툴바 영역 배치.
- 이 배치의 배경은 스크롤 콘텐츠 위 시스템 그레이 fill이며, navigation bar 자체의 Liquid Glass와 합쳐진다(→ `./toolbar.md`).

### 4.2 Liquid Glass — Floating Bottom Bar (iOS 27)

- iOS 27은 검색을 화면 하단의 **floating bar**에 올릴 수 있게 한다(엄지 도달 영역). tab bar와 나란히 놓이거나 독립 캡슐로 떠 있는다.
- 이 검색 필드의 배경은 **Liquid Glass 소재**다: 뒤 콘텐츠를 굴절·블러하는 동적 머티리얼.
- **틴트는 머티리얼에 적용**되며 불투명 채움(flat fill)이 아니다. 시스템 틴트 + semantic dynamic color를 사용해 OS가 글래스를 재채색하고 Reduce Transparency / Increased Contrast를 존중하도록 한다(→ `glass-legibility.md`).

> ⚠️ **Apple은 Liquid Glass 머티리얼의 수치(blur radius, 머티리얼 불투명도, 틴트 alpha 등)를 공개하지 않는다.** 아래 웹/CSS 값은 모두 **웹 렌더링을 위한 근사치(approximation for web rendering)**이며 Apple 권위 수치가 아니다.
>
> - SwiftUI 네이티브: `glassEffect(_ glass: Glass = .regular, in shape: some Shape = DefaultGlassEffectShape())`
>   - `in:`은 **클리핑 Shape**(예: `Capsule()`, `RoundedRectangle(cornerRadius:)`)이지 컨테이너가 아니다.
>   - `Glass.regular`(기본) / `Glass.clear` / `Glass.identity`, `.interactive(_:)`, `.tint(_:)`.
>   - 여러 글래스를 묶을 땐 별도 래퍼 뷰 `GlassEffectContainer`를 사용한다(이는 `in:` 인자가 아니다).
> - 웹 근사: `backdrop-filter: blur(<frostRadius>)`로 흉내내되, 정확한 반경은 비공개이므로 내부 디자인 토큰으로 정의해야 한다.

---

## 5. States

| State | 설명 |
|-------|------|
| **Empty (idle)** | 비포커스. magnifyingglass + placeholder("검색") 표시, clear/Cancel 없음. 그레이 fill. |
| **Focused** | 탭 시 first responder 획득, 키보드 슬라이드업. Cancel 버튼이 우측에서 슬라이드 인(설정 시). placeholder 좌측 정렬로 이동(시스템 동작). |
| **Typing** | 텍스트 입력 중. 입력값이 비어있지 않으면 trailing clear 버튼(`xmark.circle.fill`) fade in. 실시간 필터링 시 결과가 즉시 갱신. |
| **Results** | 검색어에 대한 결과 표시 상태. 검색 필드 자체는 Focused/Filled 유지, 하단/리스트에 결과 렌더. 결과 없음 시 빈 상태(→ `./empty-states.md`) 노출. |
| **Filled (blurred)** | 입력값 있으나 포커스 해제. clear 버튼 유지, Cancel은 숨김 가능. |
| **Disabled** | 비활성. ~50% opacity, 터치 불가(드물게 사용). |

### 상태 전이

```
Empty ──(탭)──→ Focused  (키보드 업, Cancel 슬라이드 인)
Focused ──(첫 글자)──→ Typing  (clear 버튼 fade in)
Typing ──(쿼리 변경)──→ Results  (실시간 필터)
Results ──(clear 탭)──→ Focused/Empty  (텍스트 비움)
Focused/Typing ──(Cancel 탭)──→ Empty  (텍스트 비움, 포커스 해제, 키보드 dismiss)
Focused ──(외부 탭 / 스크롤)──→ Filled 또는 Empty  (포커스 해제)
```

---

## 6. Tokens

### 컨테이너(track) 배경

| 컨텍스트 | Light | Dark | 토큰 |
|---------|-------|------|------|
| Inline/Navbar 검색 막대 | `#767680` a:0.12 | `#767680` a:0.24 | `fills.tertiary` |
| Liquid Glass(floating) 배경 | n/a — 동적 머티리얼 | n/a — 동적 머티리얼 | `glassEffect(.regular)` (네이티브). 웹은 `backdrop-filter` 근사 |

> **Note**: 시스템 검색 막대의 그레이는 별도 "search fill" 토큰이 따로 발행되어 있지 않으므로, 가장 근접한 시스템 토큰인 `fills.tertiary`(tertiarySystemFill)를 사용한다. 정확한 검색 막대 그레이가 이와 미세하게 다를 수 있으나, Apple이 전용 수치를 공개하지 않아 검증 불가다. floating Liquid Glass 변형은 불투명 fill이 아니라 머티리얼이므로 색 토큰이 아니라 **glass API / web 근사**로 표현한다.

### 텍스트 / 글리프 색상

| 역할 | Light | Dark | 토큰 |
|------|-------|------|------|
| 입력 텍스트 | `#000000` | `#ffffff` | `labels.primary` |
| Placeholder | `#3c3c43` a:0.3 | `#ebebf5` a:0.3 | `labels.tertiary` |
| magnifyingglass / mic 글리프 | `#3c3c43` a:~0.6 | `#ebebf5` a:~0.7 | `labels.secondary` |
| Clear 버튼(`xmark.circle.fill`) | `#3c3c43` a:0.3 | `#ebebf5` a:0.3 | `labels.tertiary` |
| Cancel 버튼 | `#0088ff` | `#0091ff` | `accents.blue` |

> **Reduce Transparency**: floating Liquid Glass 검색 필드는 Reduce Transparency가 켜지면 불투명 폴백을 제공해야 한다(머티리얼 → 불투명). Apple은 폴백 수치를 명시하지 않으므로 완전 불투명 배경(예: `backgrounds.secondary` `#f2f2f7` / `#1c1c1e`)으로 대체한다. 웹: `@media (prefers-reduced-transparency: reduce)`. 상세는 `glass-legibility.md` 참조.

### Typography

| 역할 | 스타일 | 크기 | Weight | Letter Spacing |
|------|--------|------|--------|----------------|
| 입력 텍스트 | Body | 17pt | Regular | -0.43 |
| Placeholder | Body | 17pt | Regular | -0.43 |
| Cancel 버튼 | Body | 17pt | Regular | -0.43 |
| Scope Bar 세그먼트 | Subheadline | 15pt | Regular/Medium | -0.23 |

Dynamic Type 완전 지원 필수. `adjustsFontForContentSizeCategory = true`(UIKit) / `.dynamicTypeSize()`(SwiftUI).

---

## 7. Behavior

### Cancel 버튼

- 포커스 획득 시 우측에서 슬라이드 인(`showsCancelButton`). 탭하면 텍스트를 비우고 포커스를 해제하며 키보드를 dismiss한다.
- 애니메이션(근사): ~0.25s, navigation push/pop 커브 유사. 정확 커브는 시스템 비공개 → 웹 근사.

### Clear 버튼

- 입력이 비어있지 않을 때만 표시. 탭 시 입력 텍스트만 비우고 포커스는 유지한다.
- 출현/소멸: fade ~0.1s (근사).

### 실시간 필터 vs 제출 검색

- iOS 검색은 보통 **입력 즉시(live) 필터링**한다(`searchable`의 텍스트 바인딩이 즉시 갱신).
- 비용이 큰 검색(네트워크 등)은 디바운스 후 또는 Return(`.search` returnKey) 제출 시 수행한다.

### Scope Bar

- 검색 범위를 좁히는 segmented control. SwiftUI `.searchScopes(_:scopes:)`로 선언.
- 검색 활성(포커스/입력) 시에만 노출되는 것이 일반적이다.

### Keyboard

- `returnKeyType = .search`, `keyboardType`은 검색 대상에 맞게 설정(`.default` 일반).
- 검색 dismiss: Cancel / 외부 탭 / 결과 스크롤 begin 시.

---

## 8. Accessibility

| 속성 | 값 |
|------|-----|
| `accessibilityLabel` | "검색" 또는 검색 대상 명시("연락처 검색") |
| `accessibilityTraits` | `.searchField` |
| `accessibilityHint` | 검색 동작 안내(필요 시) |
| `accessibilityValue` | 현재 입력 텍스트 |
| 터치 타겟 | 검색 막대·clear·Cancel 모두 **≥ 44×44 pt** 확보. 시각 높이 36pt여도 hit slop으로 44pt 보장 |
| Clear 버튼 라벨 | "지우기" / "Clear text" |
| Cancel 버튼 라벨 | "취소" / "Cancel" |
| `textContentType` | 검색 컨텍스트에 맞게(예: `.none`, 자동완성 불필요 시 비활성) |
| VoiceOver 결과 | 결과 개수 변경 시 `UIAccessibility.post(notification: .announcement, argument:)` 권장 |
| Reduce Transparency | floating Liquid Glass 검색 필드는 불투명 폴백 제공(§6 Tokens 참조) |
| Increased Contrast | 글리프·placeholder 대비 강화; IC 라벨 토큰 사용 |
| Dynamic Type | Body 17pt 기준 스케일, 큰 글자 크기에서 막대 높이 가변 |
| Focus(Full Keyboard Access) | 키보드 포커스 시 ≥3:1 대비 focus ring 제공(공유 focus-ring 토큰 사용 권장) |

---

## 9. Framework Notes

### SwiftUI

```swift
struct ContentView: View {
    @State private var query = ""
    @State private var scope: SearchScope = .all

    var body: some View {
        NavigationStack {
            List(filtered) { item in
                Text(item.name)
            }
            // 기본: 콘텐츠 상단 / navigation bar 결합
            .searchable(text: $query, prompt: "검색")
            // 명시 배치 예: 항상 navbar drawer 노출
            // .searchable(text: $query,
            //             placement: .navigationBarDrawer(displayMode: .always),
            //             prompt: "검색")
            .searchScopes($scope) {
                Text("전체").tag(SearchScope.all)
                Text("즐겨찾기").tag(SearchScope.favorites)
            }
        }
    }
}
```

```swift
// Liquid Glass floating 검색 캡슐 (개념 예시)
// in: 은 클리핑 SHAPE 이다 (컨테이너 아님).
HStack(spacing: 8) {
    Image(systemName: "magnifyingglass")
        .foregroundStyle(.secondary)
    TextField("검색", text: $query)
}
.padding(.horizontal, 12)
.frame(height: 36)
.glassEffect(.regular, in: Capsule())   // 시스템 머티리얼; 수치는 비공개
```

### UIKit

```swift
let search = UISearchController(searchResultsController: nil)
search.searchResultsUpdater = self
search.searchBar.placeholder = "검색"
search.searchBar.returnKeyType = .search
search.searchBar.setValue("취소", forKey: "cancelButtonText")
search.searchBar.scopeButtonTitles = ["전체", "즐겨찾기"]
navigationItem.searchController = search
navigationItem.hidesSearchBarWhenScrolling = true   // .automatic 동작
```

### CSS / Svelte (웹 근사)

> 아래 모든 수치(높이 36px, radius 10px, blur 등)는 **웹 렌더링을 위한 근사치**이며 Apple 권위 수치가 아니다.

```svelte
<script>
  let value = '';
  let focused = false;
  $: showClear = value.length > 0;
</script>

<div class="search-row">
  <div class="search-field" class:focused>
    <svg class="glyph" viewBox="0 0 24 24" aria-hidden="true">
      <!-- magnifyingglass (근사 path) -->
      <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/>
      <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    </svg>
    <input
      type="search"
      bind:value
      placeholder="검색"
      aria-label="검색"
      on:focus={() => focused = true}
      on:blur={() => focused = false}
    />
    {#if showClear}
      <button class="clear" aria-label="지우기" on:click={() => value = ''}>✕</button>
    {/if}
  </div>
  {#if focused}
    <button class="cancel" on:click={() => { value=''; focused=false; }}>취소</button>
  {/if}
</div>

<style>
  :root {
    /* fills.tertiary */
    --search-fill: rgba(118, 118, 128, 0.12);
    --label-primary: #000000;
    --label-secondary: rgba(60, 60, 67, 0.6);
    --label-tertiary: rgba(60, 60, 67, 0.3);
    --accent-blue: #0088ff;
    --bg-secondary: #f2f2f7;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --search-fill: rgba(118, 118, 128, 0.24);
      --label-primary: #ffffff;
      --label-secondary: rgba(235, 235, 245, 0.7);
      --label-tertiary: rgba(235, 235, 245, 0.3);
      --accent-blue: #0091ff;
      --bg-secondary: #1c1c1e;
    }
  }

  .search-row { display: flex; align-items: center; gap: 8px; padding: 0 16px; }

  .search-field {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
    height: 36px;            /* 근사 */
    padding: 0 8px;
    background: var(--search-fill);
    border: none;
    border-radius: 10px;     /* 근사 */
    color: var(--label-primary);
    box-sizing: border-box;
  }
  .glyph { width: 17px; height: 17px; color: var(--label-secondary); flex: none; }

  .search-field input {
    flex: 1;
    border: none;
    background: transparent;
    outline: none;
    color: var(--label-primary);
    font: 17px -apple-system, system-ui, sans-serif;
    letter-spacing: -0.43px;
  }
  .search-field input::placeholder { color: var(--label-tertiary); }
  .search-field input::-webkit-search-cancel-button { -webkit-appearance: none; }

  .clear {
    border: none; background: none; cursor: pointer;
    color: var(--label-tertiary); font-size: 15px; line-height: 1;
    width: 44px; height: 44px;   /* 터치 타겟 ≥44pt */
    margin: -4px;                 /* 시각 정렬 보정 */
  }
  .cancel {
    border: none; background: none; cursor: pointer;
    color: var(--accent-blue); font: 17px -apple-system, system-ui, sans-serif;
    letter-spacing: -0.43px;
    min-width: 44px; min-height: 44px;
  }

  /* Liquid Glass floating 변형 (웹 근사 — Apple 수치 비공개) */
  .search-field.glass {
    background: rgba(255, 255, 255, 0.6);   /* 근사: 머티리얼 불투명도는 비공개 */
    backdrop-filter: blur(20px);            /* 근사: frost radius 비공개 */
    -webkit-backdrop-filter: blur(20px);
    border-radius: 9999px;                  /* capsule */
  }
  @media (prefers-color-scheme: dark) {
    .search-field.glass { background: rgba(30, 30, 30, 0.6); }
  }
  /* Reduce Transparency → 불투명 폴백 */
  @media (prefers-reduced-transparency: reduce) {
    .search-field.glass {
      background: var(--bg-secondary);
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
  }
</style>
```

---

## 10. Notes & Provenance

- **HIG 파생 컴포넌트**: Search는 카탈로그에 누락되어 있던 HIG 컴포넌트로, 추출된 Figma 키트에 전용 Search 노드가 없다. 따라서 본 스펙은 HIG / `UISearchBar` / SwiftUI `searchable` 동작과 시스템 렌더링 관찰값에 기반한다. Figma node ID는 의도적으로 생략한다(n/a — HIG 파생, 추출 키트 미포함).
- **수치 토큰화 정책**: 높이(~36pt), corner radius(~10pt), 내부 인셋, blur 반경 등은 Apple이 공개 수치로 발행하지 않는다. 본 문서의 해당 값은 **근사치**이며, 픽셀 정합이 필요하면 현재 iOS 빌드에서 직접 측정해 갱신해야 한다.
- **Liquid Glass**: 머티리얼의 blur/불투명도/틴트 alpha는 비공개다. 웹/CSS 수치는 모두 "웹 렌더링을 위한 근사치"로만 사용하고 Apple 권위 수치로 취급하지 않는다. 네이티브는 `glassEffect` API(`in:`은 Shape) + 시스템 틴트를 사용한다.
