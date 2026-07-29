# Label — iOS 27 컴포넌트 스펙

> **References**
> - Tokens: `../tokens/colors.json` (`labels.primary/secondary/tertiary/quaternary`)
> - SF Symbols 가이드: `../../../../skills/ios27-design/references/sf-symbols.md`
> - Liquid Glass 가이드: `../../../../skills/ios27-design/references/glass-legibility.md`
> - Inventory: `../../figma-ios27-pages.md`
> - Parent: `../PLAN.md`

---

## 1. Overview

여기서 "Label"은 두 가지를 함께 다룬다.

1. **SwiftUI `Label`** — 아이콘(SF Symbol) + 텍스트를 하나의 묶음(lockup)으로 표시하는 표준 컴포넌트. `Label("저장", systemImage: "tray.and.arrow.down")` 형태로, 아이콘이 텍스트 앞(leading)에 오는 가로 배치가 기본이다.
2. **일반 텍스트 레이블** — UIKit `UILabel` / SwiftUI `Text`로 표시되는 정적 텍스트. semantic label 색상 토큰(`label` / `secondaryLabel` / `tertiaryLabel` / `quaternaryLabel`)과 Dynamic Type을 사용하는 모든 텍스트가 여기에 해당한다.

iOS 27에서 Label의 핵심은 **SF Symbol + 텍스트가 폰트와 한 몸처럼 동작**한다는 점이다. 아이콘은 San Francisco 폰트와 통합되어 텍스트 베이스라인에 정렬되고 Dynamic Type에 따라 함께 커진다.

> Apple은 Label의 아이콘–텍스트 간격, 베이스라인 오프셋에 대한 **명시적 수치를 공개하지 않는다**. 아래의 px/em 값은 모두 **웹 렌더링용 근사치**이며 Apple 권위 값이 아니다.

---

## 2. Layout — 아이콘 + 텍스트 묶음

| 항목 | 동작 | 비고 |
|------|------|------|
| 배치 방향 | 아이콘 leading → 텍스트 (가로) | `.titleAndIcon`(기본) |
| 정렬 | 아이콘이 텍스트 **베이스라인**에 정렬 | Apple: SF Symbol은 San Francisco 폰트와 통합되어 inline 시 baseline 정렬 |
| 아이콘 크기 | 인접 텍스트 폰트에 **상대적**으로 스케일 | Apple은 고정 cap-height 비율을 공개하지 않음 |
| 아이콘 weight | **인접 텍스트 weight와 일치** | Semibold Headline → Semibold 심볼 |
| 간격(symbol↔text) | 시스템이 폰트 메트릭으로 결정 | 웹 근사: `gap: 0.35em`~`0.4em` (Apple 미공개) |
| 줄바꿈 | 아이콘 + 텍스트가 함께 wrap/truncate | 아이콘만 떨어져 남지 않도록 |

```
SwiftUI Label  (.titleAndIcon)
┌──────────────────────────────┐
│  [􀈽]  저장                    │   ← 아이콘이 텍스트 baseline에 정렬
└──────────────────────────────┘
   ↑ 인접 텍스트와 size·weight·color 일치
```

> **DON'T**: inline 심볼을 베이스라인에서 띄우거나 고정 px 크기로 박지 말 것. `font-size`를 상속해 1em으로 두고, 수직 정렬만 보정한다. 자세한 inline 정렬 레시피는 `sf-symbols.md`의 "Inline with text" 절 참조.

---

## 3. Label Styles

SwiftUI `.labelStyle(...)`로 동일한 `Label`을 세 가지 형태로 렌더링한다.

| Style | 표시 | 사용처 |
|-------|------|--------|
| `.titleAndIcon` (기본) | 아이콘 + 텍스트 | 리스트 행, 메뉴, 버튼 등 대부분 |
| `.titleOnly` | 텍스트만 | 아이콘이 의미를 더하지 않을 때 |
| `.iconOnly` | 아이콘만 | 툴바·탭바 등 공간이 좁고 의미가 자명할 때 |

```swift
Label("좋아요", systemImage: "heart")
    .labelStyle(.iconOnly)   // 아이콘만 표시되지만 접근성 레이블은 "좋아요" 유지
```

> `.iconOnly`로 텍스트를 숨겨도 **접근성 레이블은 사라지지 않는다** — §6 참조.

---

## 4. Truncation & Line Limits

| 항목 | 권장 동작 |
|------|----------|
| 기본 | 한 줄, 끝에서 말줄임(`…`, tail truncation) |
| 다중 줄 | `lineLimit(n)` / CSS `-webkit-line-clamp` |
| Dynamic Type 큰 크기 | 본문 텍스트는 **자르지 말 것** — 줄바꿈을 허용하고 레이아웃을 전환 (HStack→VStack) |
| 묶음 wrap | 아이콘과 텍스트가 함께 줄바꿈, 아이콘만 고립 금지 |

```css
/* 웹 근사: 1줄 tail truncation */
.ios-label__title {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* 다중 줄 clamp */
.ios-label__title--multiline {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  white-space: normal;
}
```

> Apple HIG: AX(접근성) Dynamic Type 크기에서도 본문은 말줄임 없이 끝까지 보여야 한다. 좁아지면 truncate가 아니라 줄바꿈/레이아웃 전환으로 대응한다.

---

## 5. Semantic Label Color Tokens

텍스트 색상은 항상 semantic label 토큰을 쓴다. Apple은 HIG/UIColor에 **정규 hex를 공개하지 않으며** 하드코딩을 권장하지 않는다 — 아래 값은 Apple Design Resources 키트에서 샘플링한 근사치다.

| 토큰 | 역할 | Light | Dark |
|------|------|-------|------|
| `labels.primary` | 본문/제목 (주 텍스트) | `#000000` (a:1) | `#ffffff` (a:1) |
| `labels.secondary` | 부제·캡션 | `#3c3c43` a:0.6 | `#ebebf5` a:0.7¹ |
| `labels.tertiary` | placeholder·비활성 | `#3c3c43` a:0.3 | `#ebebf5` a:0.3 |
| `labels.quaternary` | 가장 희미한 보조 | `#3c3c43` a:0.18 | `#ebebf5` a:0.16 |

> ¹ Dark `secondary`는 repo에서 0.7로, legacy Apple 레시피의 0.6과 다르다. iOS 27 재튜닝으로 추정되나 **iOS 27 Apple Design Resources 키트로 검증 전까지 확정 불가**.

### Increased Contrast 변형

각 토큰에 `icLight` / `icDark`(Increased-Contrast) 변형이 있으며, 시스템 "대비 증가" 설정(`colorSchemeContrast == .increased` / `UIAccessibility.isDarkerSystemColorsEnabled` / CSS `@media (prefers-contrast: more)`) 활성화 시 더 진한 값으로 전환한다. (예: `secondary.icLight` a:0.8)

### Dynamic Type 연동

- 모든 레이블 텍스트는 **Dynamic Type 지원 필수**. 폰트 크기를 고정하지 말 것.
- 색상은 위 semantic 토큰을 사용해 Light/Dark/IC 4-mode를 OS가 자동 처리하도록 한다.
- 웹: `rem`/`clamp()`로 사용자 폰트 스케일을 따르게 하고, 색상은 CSS 변수(`--color-label-primary` 등)로 매핑.

---

## 6. SF Symbols 페어링

`Label`의 아이콘은 SF Symbol을 쓴다. 핵심 규칙(상세는 `sf-symbols.md`):

- **Weight 일치**: 심볼 weight = 인접 텍스트 weight.
- **Size 상대 스케일**: 텍스트에 상대적으로(small/medium/large), 고정 px 금지.
- **Color 일치**: Monochrome/Hierarchical 모드로 인접 텍스트와 같은 tint(`labels.primary` 또는 accent)를 사용. inline 텍스트와 독립적인 색을 넣지 않는다.
- **Baseline 정렬**: inline 시 텍스트 베이스라인에 정렬, Dynamic Type에 따라 함께 스케일.
- Liquid Glass 표면(툴바·탭바) 위 심볼은 가독성을 위해 weight 하한 `.semibold` 및 단색/계층 모드 우선 (→ `glass-legibility.md` §8).

---

## 7. 접근성

| 항목 | 요구사항 |
|------|---------|
| **`.iconOnly` 접근성 레이블** | 아이콘만 표시해도 **반드시 텍스트 접근성 레이블 유지**. SwiftUI `Label`은 title을 자동으로 접근성 레이블로 노출 — title을 비워두지 말 것. UIKit/웹은 `accessibilityLabel` / `aria-label` 명시 |
| **장식용 아이콘** | 텍스트와 의미가 중복되는 순수 장식 아이콘은 `aria-hidden="true"` / `accessibilityHidden` 처리 |
| **색상 대비** | 본문 텍스트 4.5:1, 대형 텍스트/UI 3:1 (WCAG AA). `tertiary`/`quaternary`는 보조 용도로만, 본문 금지 |
| **Dynamic Type** | AX 크기까지 잘림 없이 확장. `isAccessibilityCategory`에서 HStack→VStack 전환 |
| **Reduce Transparency** | vibrant label은 머티리얼 위 동적 블렌드이므로, 불투명 폴백 시 semantic label 토큰으로 대체 |

```svelte
<!-- 웹: iconOnly여도 접근성 레이블 유지 -->
<button class="ios-label-icononly" aria-label="좋아요">
  <span class="ios-symbol" aria-hidden="true"><!-- SF Symbol --></span>
</button>
```

> **DON'T**: `.iconOnly`로 텍스트를 숨기면서 접근성 레이블까지 비우면 VoiceOver가 읽을 내용이 사라진다.

---

## 8. 프레임워크 구현 참고

### SwiftUI

```swift
// 기본: 아이콘 + 텍스트
Label("저장", systemImage: "tray.and.arrow.down")

// 아이콘만 (접근성 레이블은 "좋아요" 유지)
Label("좋아요", systemImage: "heart")
    .labelStyle(.iconOnly)

// 텍스트만
Label("저장", systemImage: "tray.and.arrow.down")
    .labelStyle(.titleOnly)

// semantic 색상
Text("부제")
    .foregroundStyle(.secondary)   // labels.secondary
```

### UIKit

```swift
let label = UILabel()
label.text = "부제"
label.font = .preferredFont(forTextStyle: .subheadline)  // Dynamic Type
label.adjustsFontForContentSizeCategory = true
label.textColor = .secondaryLabel   // labels.secondary

// 아이콘만 버튼 — 접근성 레이블 필수
button.setImage(UIImage(systemName: "heart"), for: .normal)
button.accessibilityLabel = "좋아요"
```

### Svelte / CSS

```svelte
<span class="ios-label">
  <span class="ios-label__icon" aria-hidden="true"><!-- SF Symbol 1em --></span>
  <span class="ios-label__title">저장</span>
</span>

<style>
  .ios-label {
    display: inline-flex;
    align-items: baseline;      /* 텍스트 baseline 정렬 */
    gap: 0.35em;                /* 웹 근사 — Apple 미공개 */
    color: var(--color-label-primary);
    font: inherit;              /* Dynamic Type / 폰트 상속 */
  }
  .ios-label__icon {
    font-size: 1em;             /* 텍스트에 상대 스케일, 고정 px 금지 */
    vertical-align: -0.125em;   /* baseline 보정 — 웹 관례, Apple 값 아님 */
  }
  .ios-label__title {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
</style>
```

> 모든 px/em 수치는 웹 렌더링 근사치다. 네이티브 플랫폼은 SwiftUI `Label` / UIKit의 폰트 통합과 Dynamic Type을 그대로 사용해 OS가 간격·정렬·스케일을 처리하게 한다.
