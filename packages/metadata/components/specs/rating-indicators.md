# Rating Indicators Component Spec

> **References**
> - Tokens: `../tokens/colors.json`, `../tokens/spacing.json`, `../tokens/animations.json`
> - Inventory: `../../figma-ios27-pages.md`
> - Parent: `../PLAN.md`
> - HIG: <https://developer.apple.com/design/human-interface-guidelines/ratings-and-reviews>
> - SF Symbols: `star`, `star.fill`, `star.leadinghalf.filled`

---

## 1. Overview

iOS 27의 Rating Indicator. 별(또는 커스텀 심볼)을 한 줄로 나열해 평점을 표시하거나 입력받는 컨트롤. App Store 리뷰 점수, 콘텐츠 만족도, 사용자 평가 입력 등에 사용된다.

> **⚠️ Apple 표준 컨트롤 부재**: Apple은 별점 전용 UIKit 스톡 컨트롤(예: 가칭 `UIRatingControl`)을 **제공하지 않는다**. 별점 UI는 관례적으로 **SF Symbols**(`star` / `star.fill` / `star.leadinghalf.filled`)를 가로 스택으로 조합해 직접 구현한다. AppKit에는 `NSLevelIndicator`의 `.rating` 스타일이 있으나 iOS/UIKit에는 대응 컨트롤이 없다. 본 스펙은 따라서 단일 Figma 노드/UIKit 클래스에 매핑되지 않으며, **SF Symbols 조합 패턴을 문서화**한다.

- **Figma Node**: 없음 (스톡 컴포넌트 부재 — SF Symbols 조합으로 구성)
- **구성 심볼**:
  - `star` — 빈 별 (empty)
  - `star.fill` — 채워진 별 (filled)
  - `star.leadinghalf.filled` — 반쪽 별 (선행 절반만 채움, fractional 표시용)
- **UIKit 클래스**: 없음 (커스텀 — `UIStackView` + `UIImageView` / `UIButton` 조합)
- **SwiftUI**: 없음 (커스텀 — `HStack` + `Image(systemName:)`)
- **AppKit 참고**: `NSLevelIndicator` (`levelIndicatorStyle = .rating`) — iOS 비대응

---

## 2. Dimensions

### 심볼 (별)

| 속성 | 값 |
|------|-----|
| 심볼 간 간격 | 2~4 pt (밀집), 8 pt (여유) |
| 정렬 | 가로 1행, baseline/center 정렬 |

### 사이즈 프리셋

심볼 크기는 동반 텍스트의 Dynamic Type 스타일에 맞춰 SF Symbol point size로 스케일한다.

| 프리셋 | 심볼 point size | 용도 |
|--------|----------------|------|
| Small | 13 pt | 인라인(리스트 행 부가 정보), 읽기 전용 |
| Medium | 17 pt | 본문 동반(기본) |
| Large | 24 pt | 강조 헤더, 상세 화면 |
| Interactive (입력) | 28+ pt | 사용자 입력 — 단, 터치 타겟은 별도 보장 (아래) |

### 인터랙티브 터치 타겟 (필수)

| 속성 | 값 |
|------|-----|
| 별당 최소 터치 타겟 | **44 × 44 pt** (HIG 최소 권장) |
| 비고 | 심볼 자체가 작아도(예: 24pt) 히트 에어리어는 44pt 정사각형으로 확장. 별 간격이 좁으면 인접 별 오탭 방지를 위해 타겟이 겹치지 않게 분배 |

> 읽기 전용 표시에는 44pt 타겟 규칙이 적용되지 않는다(탭 불가). 인터랙티브 입력일 때만 필수.

---

## 3. Variants

| Variant | 설명 | 특이사항 |
|---------|------|---------|
| Read-only (display) | 평점을 표시만 함 | 탭 불가, `star.leadinghalf.filled`로 반/소수점 표현 가능 |
| Interactive (input) | 사용자가 탭/드래그로 평점 입력 | 별당 44pt 타겟, 보통 정수 단위 |
| Whole-star | 정수 단위만 (1~5) | `star` / `star.fill` 2종만 사용 |
| Half-star | 0.5 단위 | `star.leadinghalf.filled` 추가 사용 |
| Fractional (display only) | 임의 소수(예: 4.3) | 마지막 별을 부분 마스킹/클리핑으로 표현 (반쪽 심볼로는 0.5 단위만 정확) |
| Custom symbol | 별 대신 하트·원 등 | `heart` / `heart.fill`, `circle` / `circle.fill` 등 동일 패턴 |

> **Whole vs Half/Fractional**: 입력은 정수 또는 0.5 단위가 일반적이다. 임의 소수(4.3 등)는 **표시 전용**으로, 반쪽 심볼은 0.5 단위까지만 정확하므로 그 이상의 정밀도는 마지막 별의 부분 채움(클리핑/그라데이션 마스크)으로 근사한다.

---

## 4. Color Tokens

### 별 색상

| 요소 | Light | Dark | 토큰 |
|------|-------|------|------|
| Filled (채워진 별) | `#ffcc00` | `#ffd600` | `accents.yellow` |
| Empty (빈 별) | `rgba(118,118,128, 0.12)` | `rgba(118,118,128, 0.24)` | `fills.tertiary` |

> **Filled 색상 선택**: 별점 강조색은 관례적으로 노란색(`accents.yellow`)을 쓰지만, 앱의 강조색(`accents.blue` 등)을 그대로 따르는 디자인도 유효하다. 디자인 시스템 기본값은 `accents.yellow`로 두되, 브랜드 강조색으로 토큰 치환 가능하도록 한다.

### Empty 별 대안

| 표현 방식 | 설명 |
|-----------|------|
| Fill 톤(권장) | 채워진 `star.fill`을 `fills.tertiary`로 칠해 채움/비움 모두 동일 실루엣 유지 |
| 아웃라인 | `star`(윤곽선)을 `labels.tertiary` 등으로 표시 — 채움 별과 형태가 달라 대비 시 주의 |

### 상태별

| 상태 | 처리 |
|------|------|
| Disabled | 전체 50% opacity |
| Pressed (입력 중) | 현재 위치까지 별 즉시 채움 (실시간 피드백) |

---

## 5. Typography

Rating Indicator 자체에는 텍스트가 없으나, 평점은 거의 항상 보조 레이블과 함께 쓰인다.

| 역할 | 스타일 | 크기 | 색상 |
|------|--------|------|------|
| 숫자 평점 (예: "4.3") | Body / Headline | 17pt | `labels.primary` |
| 리뷰 개수 (예: "(1,204)") | Footnote | 13pt | `labels.secondary` |
| 척도 캡션 (예: "별 5개 중") | Caption1 | 12pt | `labels.tertiary` |

---

## 6. State Transitions

### Interactive (입력) 흐름

```
Idle ──(별 탭)──→ Selected (탭한 별까지 채움)
Idle ──(드래그 시작)──→ Tracking (손가락 위치까지 실시간 채움)
Tracking ──(드래그)──→ Tracking (값 연속 갱신, 보통 정수로 스냅)
Tracking ──(릴리즈)──→ Selected (최종 평점 확정)
* ──(비활성화)──→ Disabled (50% opacity, 입력 차단)
```

### Read-only

상태 전이 없음. 값 변경 시 별 채움만 갱신(필요 시 §7 애니메이션).

---

## 7. Animation

### 입력 피드백

| 이벤트 | 애니메이션 |
|--------|-----------|
| 별 선택(탭) | 선택 별 스케일 1.0 → 1.15 → 1.0, `spring snappy`, 약 0.2s |
| 드래그 채움 | 실시간 (no animation, 즉각 반응) |
| 값 프로그래매틱 변경(read-only) | 채움 전이 `easeInOut`, 0.2s (선택) |

### Haptic Feedback

| 이벤트 | 패턴 |
|--------|------|
| 별 단위 통과(드래그/탭) | `.selection` |
| 최대값(5점) 도달 | `.impact(.light)` |

> 수치는 web/플랫폼 렌더링을 위한 관례적 근사이며 Apple이 공개한 별점 전용 모션 값이 아니다.

---

## 8. Accessibility

별점은 **하나의 조정 가능한 컨트롤**로 노출하는 것이 핵심이다. 별을 5개의 개별 버튼으로 읽으면 VoiceOver 경험이 나빠진다.

| 속성 | 값 |
|------|-----|
| `accessibilityTraits` | 입력 시 `.adjustable`, 읽기 전용 시 `.staticText`(또는 `.image`) |
| `accessibilityLabel` | 컨트롤 역할("평점", "Rating") |
| `accessibilityValue` | **"5점 중 3점"** / 영어 **"3 of 5 stars"** 형태의 합성 문자열 |
| `accessibilityIncrement()` | 위로 스와이프 → 평점 +1 (또는 +0.5) |
| `accessibilityDecrement()` | 아래로 스와이프 → 평점 −1 (또는 −0.5) |
| 그룹화 | 5개 심볼을 단일 접근성 요소로 병합(`accessibilityElement(children: .ignore)`) |
| Dynamic Type | 심볼 point size를 동반 텍스트 스타일에 연동 |
| 키보드 | 입력 시 ←/→(또는 ↑/↓)로 평점 증감, 화살표 step = 1(또는 0.5) |
| 색상 비대 | 채움/비움을 색상에만 의존하지 말 것 — 채움 별과 빈 별의 형태/대비로도 구분되게 |

> **VoiceOver 읽기 예시**: "평점, 5점 중 3점, 조정 가능한 컨트롤" / "Rating, 3 of 5 stars, adjustable."

---

## 9. Framework Notes

### UIKit

```swift
// 읽기 전용 별 5개 (정수 평점)
final class RatingView: UIStackView {
    var rating: Int = 0 { didSet { update() } }
    private let maxStars = 5

    init() {
        super.init(frame: .zero)
        axis = .horizontal
        spacing = 4
        for _ in 0..<maxStars {
            addArrangedSubview(UIImageView())
        }
        update()
    }
    required init(coder: NSCoder) { fatalError() }

    private func update() {
        for (i, view) in arrangedSubviews.enumerated() {
            guard let iv = view as? UIImageView else { continue }
            let filled = i < rating
            iv.image = UIImage(systemName: filled ? "star.fill" : "star")
            iv.tintColor = filled
                ? UIColor(hex: "#FFCC00")                 // accents.yellow light
                : UIColor(red: 118/255, green: 118/255, blue: 128/255, alpha: 0.12) // fills.tertiary light
        }
        // 읽기 전용 표시: 값은 읽어주되 .adjustable 로 노출하지 않는다.
        // (.adjustable 은 accessibilityIncrement()/accessibilityDecrement() 를
        //  구현한 인터랙티브 평점에만 사용 — 아래 UIButton 방식 참고)
        isAccessibilityElement = true
        accessibilityTraits = .image
        accessibilityLabel = "평점"
        accessibilityValue = "\(maxStars)점 중 \(rating)점"
    }
}

// 인터랙티브 입력: 별을 UIButton으로 만들고 각 버튼 프레임을 최소 44x44pt로 확장
// (심볼이 작아도 히트 에어리어는 44pt 보장)
```

### SwiftUI

```swift
struct StarRating: View {
    @Binding var rating: Int          // 입력 (읽기 전용이면 let)
    let maxStars: Int = 5
    var interactive: Bool = true

    var body: some View {
        HStack(spacing: 4) {
            ForEach(1...maxStars, id: \.self) { index in
                Image(systemName: index <= rating ? "star.fill" : "star")
                    .foregroundStyle(index <= rating
                        ? Color.yellow          // accents.yellow
                        : Color(.tertiaryLabel)) // empty (또는 fills.tertiary)
                    .font(.system(size: 24))
                    .frame(minWidth: interactive ? 44 : nil,
                           minHeight: interactive ? 44 : nil) // 44pt 터치 타겟
                    .contentShape(Rectangle())
                    .onTapGesture {
                        if interactive { rating = index }
                    }
            }
        }
        // 단일 조정 가능 요소로 묶기
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("평점")
        .accessibilityValue("\(maxStars)점 중 \(rating)점") // "3 of 5 stars"
        .accessibilityAdjustableAction { direction in
            switch direction {
            case .increment: rating = min(rating + 1, maxStars)
            case .decrement: rating = max(rating - 1, 0)
            @unknown default: break
            }
        }
    }
}

// Half / fractional 표시(읽기 전용): star.leadinghalf.filled 사용
// Image(systemName: "star.leadinghalf.filled")
```

### Flutter

```dart
class StarRating extends StatelessWidget {
  const StarRating({
    super.key,
    required this.rating,     // 0.0 ~ maxStars (0.5 단위 지원)
    this.maxStars = 5,
    this.onChanged,           // null이면 읽기 전용
    this.size = 24,
  });

  final double rating;
  final int maxStars;
  final ValueChanged<int>? onChanged;
  final double size;

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final filledColor = isDark ? const Color(0xFFFFD600) : const Color(0xFFFFCC00); // accents.yellow
    final emptyColor = Color(0x1F767680); // fills.tertiary light (0.12)

    return Semantics(
      label: '평점',
      value: '$maxStars점 중 ${rating.toStringAsFixed(rating % 1 == 0 ? 0 : 1)}점',
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: List.generate(maxStars, (i) {
          final position = i + 1;
          final IconData icon;
          if (rating >= position) {
            icon = CupertinoIcons.star_fill;
          } else if (rating >= position - 0.5) {
            icon = CupertinoIcons.star_lefthalf_fill; // half
          } else {
            icon = CupertinoIcons.star;
          }
          final star = Icon(
            icon,
            size: size,
            color: rating >= position - 0.5 ? filledColor : emptyColor,
          );
          if (onChanged == null) return Padding(
            padding: const EdgeInsets.symmetric(horizontal: 2),
            child: star,
          );
          // 인터랙티브: 최소 44x44 터치 타겟
          return GestureDetector(
            behavior: HitTestBehavior.opaque,
            onTap: () => onChanged!(position),
            child: SizedBox(
              width: 44, height: 44,
              child: Center(child: star),
            ),
          );
        }),
      ),
    );
  }
}
```

### CSS / Svelte

```svelte
<script>
  export let rating = 0;        // 0~5 (0.5 단위)
  export let max = 5;
  export let interactive = false;

  $: stars = Array.from({ length: max }, (_, i) => {
    const pos = i + 1;
    if (rating >= pos) return 'full';
    if (rating >= pos - 0.5) return 'half';
    return 'empty';
  });

  function select(i) {
    if (interactive) rating = i + 1;
  }
</script>

<div
  class="rating"
  role={interactive ? 'slider' : 'img'}
  aria-label="평점"
  aria-valuenow={interactive ? rating : undefined}
  aria-valuemin={interactive ? 0 : undefined}
  aria-valuemax={interactive ? max : undefined}
  aria-valuetext={`${max}점 중 ${rating}점`}
>
  {#each stars as state, i}
    <button
      class="star {state}"
      class:interactive
      disabled={!interactive}
      tabindex={interactive ? 0 : -1}
      on:click={() => select(i)}
    >
      <!-- SF Symbol 대응: star / star.fill / star.leadinghalf.filled 형태의 SVG 사용 -->
      ★
    </button>
  {/each}
</div>

<style>
  .rating { display: inline-flex; gap: 4px; }

  .star {
    border: 0;
    background: transparent;
    padding: 0;
    font-size: 24px;
    line-height: 1;
    color: rgba(118, 118, 128, 0.12); /* fills.tertiary light — empty */
  }
  .star.full { color: #ffcc00; }        /* accents.yellow light — filled */
  .star.half {
    /* 절반 채움: 그라데이션 마스크로 leadinghalf 근사 */
    background: linear-gradient(90deg, #ffcc00 50%, rgba(118,118,128,0.12) 50%);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  /* 인터랙티브: 최소 44x44pt 터치 타겟 */
  .star.interactive {
    min-width: 44px;
    min-height: 44px;
    cursor: pointer;
  }

  @media (prefers-color-scheme: dark) {
    .star { color: rgba(118, 118, 128, 0.24); } /* fills.tertiary dark */
    .star.full { color: #ffd600; }              /* accents.yellow dark */
    .star.half {
      background: linear-gradient(90deg, #ffd600 50%, rgba(118,118,128,0.24) 50%);
      -webkit-background-clip: text;
      background-clip: text;
    }
  }

  .star:disabled { cursor: default; }
</style>
```

> ★ 글리프는 예시이며, 실제 구현은 `star` / `star.fill` / `star.leadinghalf.filled` SF Symbol에 대응하는 SVG 또는 SF Pro 아이콘을 사용해 iOS 실루엣을 맞춘다.
