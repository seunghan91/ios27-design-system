# Charts Component Spec

> **References**
> - Tokens: `../tokens/colors.json`, `../tokens/spacing.json`, `../tokens/animations.json`
> - Accessibility: `../references/accessibility.md` (Differentiate Without Color, Dynamic Type, Audio Graphs)
> - Inventory: `../../figma-ios27-pages.md`
> - Parent: `../PLAN.md`
> - Apple HIG: [Charting data](https://developer.apple.com/design/human-interface-guidelines/charting-data)
> - Apple Framework: [Swift Charts](https://developer.apple.com/documentation/charts)
> - WWDC: WWDC22 "Hello Swift Charts" / "Swift Charts: Raise the bar"

---

## 1. Overview

iOS 27의 Charts는 **Swift Charts** 프레임워크를 기반으로 하는 데이터 시각화 컴포넌트다. Apple은 차트를 고정된 시각 컴포넌트가 아니라 **마크(mark) + 축(axis) + 범례(legend)** 의 조합으로 정의하며, 데이터를 선언적으로 매핑한다.

차트는 시스템 UI 컴포넌트가 아니라 **HIG 콘텐츠 컴포넌트**이므로, Apple은 차트의 크기·여백·막대 두께에 대한 고정 수치를 발표하지 않는다. 아래의 모든 픽셀/포인트 값은 **웹 렌더링을 위한 권장 기본값(guidance)** 이며 Apple 권위 수치가 아니다.

- **SwiftUI**: `Chart { ... }` (`import Charts`)
- **UIKit**: 직접 등가 클래스 없음 → `UIHostingController(rootView: Chart { ... })` 로 호스팅
- **핵심 원칙**: 데이터를 마크로 매핑 → 축/범례 자동 생성 → 색은 의미(semantic)와 토큰으로 표현 → 색만으로 구분하지 않음(Differentiate Without Color)
- **Figma Node**: 해당 없음 — Charts는 카탈로그에 신규로 추가되는 콘텐츠 컴포넌트이며 검증된 Figma 노드 ID가 없다 (날조 금지).

---

## 2. Chart Types (Marks)

Swift Charts는 차트 "종류"를 별도 위젯으로 두지 않고, **Mark** 를 조합해 표현한다. 동일한 데이터에 서로 다른 마크를 얹어 복합 차트를 만들 수 있다.

| Mark | Swift Charts | 용도 | 비고 |
|------|--------------|------|------|
| Bar | `BarMark` | 카테고리별 양 비교 | 수직/수평, 누적(stacked) 가능 |
| Line | `LineMark` | 시간/연속값의 추세 | `interpolationMethod` 로 곡선화 |
| Area | `AreaMark` | 누적량·범위 강조 | Line 아래 영역 채움 |
| Point | `PointMark` | 개별 데이터 포인트(산점도) | `symbol`/`symbolSize` 로 형태 구분 |
| Sector | `SectorMark` | 비율(파이/도넛) | iOS 17+, `angularInset`/`innerRadius` |
| Rule | `RuleMark` | 기준선·임계값·범위 표시 | 수평/수직 가이드라인 |
| Rectangle | `RectangleMark` | 히트맵·구간 셀 | 격자형 시각화 |

```
복합 차트 예 (Line + Point + Rule):

값 ▲
  │        ╭─●─╮
  │   ●───╯     ╰─●        ← LineMark + PointMark
  ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄  ← RuleMark (평균/목표 기준선, dash)
  │ ●
  └──────────────────▶ 시간
```

---

## 3. Anatomy (구성 요소)

| 요소 | 설명 | 기본 표시 |
|------|------|-----------|
| Plot area | 마크가 그려지는 영역 | 차트 본문 |
| X axis | 가로축 (보통 카테고리/시간) | 자동 눈금 + 레이블 |
| Y axis | 세로축 (보통 값) | 자동 눈금 + 레이블 |
| Gridlines | 눈금선 | `separator` 토큰 색, 옅게 |
| Axis labels | 축 눈금 레이블 | `labels.secondary` |
| Legend | 계열 식별 범례 | 항목 ≥ 2일 때 자동 |
| Annotation | 마크 부가 설명/값 말풍선 | 선택적 (`.annotation`) |

- 축과 범례는 **자동 생성**이 기본이다. 명시적 제어가 필요할 때만 `.chartXAxis`, `.chartYAxis`, `.chartLegend` 로 덮어쓴다.
- Plot area의 여백/패딩은 Apple이 고정값을 발표하지 않는다. 웹 권장: 상하 `spacing.md`(≈12pt), 좌우 축 레이블 폭만큼 자동 확보.

---

## 4. Color Tokens

차트 계열 색상은 **accent 토큰**에서 가져온다. Apple은 시스템 틴트/시맨틱 다이내믹 컬러 사용을 권장하므로, 차트도 동일 토큰 체계를 따른다.

### 단일 계열

| 요소 | Light | Dark | 토큰 |
|------|-------|------|------|
| 주 계열 (bar/line/area) | `#0088ff` | `#0091ff` | `accents.blue` |
| 기준선 (Rule) | `rgba(60,60,67, 0.6)` | `rgba(235,235,245, 0.6)` | `labels.secondary` |
| Gridline | `rgba(60,60,67, 0.29)` | `rgba(84,84,88, 0.6)` | `separator` |
| 축 레이블 | `rgba(60,60,67, 0.6)` | `rgba(235,235,245, 0.6)` | `labels.secondary` |

### 다중 계열 (권장 순서)

여러 계열을 구분할 때는 인접 색 혼동을 줄이기 위해 색상환에서 떨어진 accent를 번갈아 사용한다.

| 순서 | 토큰 | Light |
|------|------|-------|
| 1 | `accents.blue` | `#0088ff` |
| 2 | `accents.orange` | `#ff8d28` |
| 3 | `accents.green` | `#34c759` |
| 4 | `accents.purple` | `#cb30e0` |
| 5 | `accents.teal` | `#00c3d0` |
| 6 | `accents.pink` | `#ff2d55` |

> **Increase Contrast**: OS의 Increase Contrast(`colorSchemeContrast == .increased` / `prefers-contrast: more`)가 켜지면 각 accent의 `icLight`/`icDark` 변형으로 전환한다. 예: `accents.blue.icLight = #1e6ef4`.

### Display P3 주의

위 hex는 Apple Design Resources의 **sRGB 참조값**이며, 디바이스에서는 Display P3 와이드 색역으로 렌더된다. 웹에서 채도 높은 accent를 그대로 재현하려면 `@supports (color: color(display-p3 ...))` 로 P3 변형을 선택 제공한다. (Apple 권위 수치 아님 — 웹 근사.)

---

## 5. Differentiate Without Color

**색만으로 계열을 구분하면 안 된다.** Differentiate Without Color(`shouldDifferentiateWithoutColor` / SwiftUI `accessibilityDifferentiateWithoutColor` / CSS는 항상 적용 권장)가 켜진 환경에서도 계열을 식별할 수 있도록, **색 + 비색(non-color) 단서** 를 함께 부여한다. 자세한 매핑은 `../references/accessibility.md` 참조.

| 마크 | 비색 구분 단서 |
|------|----------------|
| Line | 선 패턴: `solid` / `dash` / `dot` / `dashDot` (Swift Charts `lineStyle(StrokeStyle(dash:))`) |
| Point | 심볼 형태: `circle` / `square` / `triangle` / `diamond` / `cross` (`symbol(by:)`) |
| Bar | 패턴 채움(해치/도트) 또는 직접 라벨 |
| Sector | 인접 섹터 간 `angularInset` + 직접 라벨 |
| 전체 | 범례 텍스트 + 마크별 직접 값 라벨(`.annotation`) |

- 상태/시맨틱 계열(성공/경고/오류)은 색뿐 아니라 SF Symbol 글리프를 동반한다: success → `checkmark.circle`, warning → `exclamationmark.triangle`, error → `xmark.octagon`.
- 웹/CSS에는 Differentiate Without Color 미디어 쿼리가 없으므로, **항상** 형태/대시/라벨 단서를 함께 렌더한다.

---

## 6. Typography & Dynamic Type

차트의 모든 텍스트(축 레이블, 범례, 값 라벨)는 **Dynamic Type** 를 따른다. 폰트 크기를 하드코딩하지 말고 텍스트 스타일을 사용한다.

| 역할 | 스타일 | 기본 크기 | 색상 |
|------|--------|-----------|------|
| 차트 제목 | Headline | 17pt | `labels.primary` |
| 축 눈금 레이블 | Caption / Caption 2 | 12 / 11pt | `labels.secondary` |
| 범례 항목 | Footnote | 13pt | `labels.secondary` |
| 값/데이터 라벨 | Caption | 12pt | `labels.primary` |
| Annotation | Caption | 12pt | `labels.secondary` |

- 큰 접근성 글자 크기(AX1~AX5)에서는 축 레이블이 겹칠 수 있다 → 눈금 수를 줄이거나(`.chartXAxis { AxisMarks(values:) }`), 레이블을 회전/생략한다.
- 범례가 길어지면 가로 스크롤 대신 줄바꿈하거나 항목을 축약한다.

---

## 7. Animation

값 전환과 계열 출현에는 **스프링 토큰**을 사용한다. 데이터가 갱신될 때 마크가 부드럽게 보간되도록 한다.

| 동작 | 토큰 | 값 |
|------|------|-----|
| 값 변경 (bar 높이/line 경로) | `animations.easing.spring.gentle` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` |
| 계열 추가/강조 | `animations.easing.spring.snappy` | `cubic-bezier(0.34, 1.56, 0.64, 1.0)` |
| 진입(나타남) | `animations.duration.normal` + `appleEaseOut` | 0.3s |
| Native spring | `spring.presets.snappy` | response 0.3 / dampingRatio 0.8 / bounce 0.15 |

- SwiftUI에서는 데이터 변경을 `withAnimation(.snappy)` / `.spring` 으로 감싸면 마크가 자동 보간된다.
- **Reduce Motion** 이 켜지면 스프링/슬라이드 전환을 제거하고 즉시 또는 단순 cross-fade로 갱신한다.
- 첫 렌더에서 막대를 0에서 자라게 하는 "grow-in"은 선택적 연출이며, 데이터 비교를 방해하지 않을 만큼만 짧게(≤0.3s) 한다.

```
값 변경 보간 (gentle spring):
  prev ──────────╮
                  ╰──→ next   (오버슈트 없이 부드럽게 정착)
```

---

## 8. Interaction

차트는 정적 표시뿐 아니라 **선택(selection)·스크러빙(scrubbing)** 인터랙션을 지원한다.

| 인터랙션 | 설명 | Swift Charts |
|----------|------|--------------|
| 선택 (Selection) | 탭한 카테고리/포인트 강조 | `.chartXSelection(value:)`, `.chartGestures` |
| 스크러빙 (Scrubbing) | 드래그로 값 따라 읽기 | `.chartXSelection` + drag, 라벨/룰 표시 |
| 확대/스크롤 | 가로 스크롤·줌 | `.chartScrollableAxes`, `.chartXVisibleDomain` |
| 하이라이트 | 선택 외 계열 디밍 | opacity 강조/감쇠 |

- 선택 시 해당 지점에 `RuleMark`(수직 가이드) + `.annotation` 값 말풍선을 띄우는 패턴이 표준이다.
- 터치 타깃은 작은 포인트라도 충분히 잡히도록 히트 영역을 넉넉히(권장 ≥ 44pt 폭의 X 밴드) 둔다.
- 선택 강조 색은 계열 accent를 유지하되, 비선택 계열의 opacity를 낮춰 대비를 만든다(색만으로 구분 금지 원칙 유지).

---

## 9. Accessibility

차트는 **VoiceOver + Audio Graphs** 로 비시각 사용자에게도 전달되어야 한다. 상세 항목은 `../references/accessibility.md` 참조.

| 속성 | 값 |
|------|-----|
| `accessibilityLabel` (차트) | 차트 종류 + 주제 ("막대 그래프: 요일별 걸음 수") |
| 마크 데이터 | `.accessibilityLabel` + `.accessibilityValue` 를 데이터 포인트별로 부여 |
| Audio Graph | `AXChartDescriptor` 로 음향 그래프 제공 (값을 음높이로 청취) |
| 요약 | `.chartOverlay` 없이도 추세 요약을 텍스트로 제공 ("3월 이후 상승 추세") |
| Differentiate Without Color | §5의 형태/대시/글리프 단서 필수 |
| Dynamic Type | §6 — 텍스트 스타일 사용, 하드코딩 금지 |
| 대비 | 축선/그리드는 `separator`, 텍스트는 `labels.secondary` 로 충분한 대비 확보 |

---

## 10. Framework Notes

### SwiftUI (Swift Charts)

```swift
import Charts

struct StepData: Identifiable {
    let id = UUID()
    let day: String
    let steps: Int
    let series: String   // 다중 계열 구분 키
}

Chart(data) { item in
    // Bar
    BarMark(
        x: .value("요일", item.day),
        y: .value("걸음 수", item.steps)
    )
    .foregroundStyle(by: .value("계열", item.series))   // accent 자동 배정
    // 색만이 아니라 패턴/심볼도 함께 매핑 (Differentiate Without Color)
    .position(by: .value("계열", item.series))
}
// 기준선 (Rule)
.chartForegroundStyleScale([
    "이번 주": Color(hex: "#0088FF"),
    "지난 주": Color(hex: "#FF8D28"),
])
.chartXAxis { AxisMarks() }
.chartYAxis { AxisMarks(position: .leading) }
.chartLegend(position: .bottom)
.frame(height: 240)               // 웹/디자인 가이드 기본값 — Apple 권위 수치 아님

// Line + Point + Rule 복합
Chart(series) { p in
    LineMark(x: .value("월", p.month), y: .value("값", p.value))
        .interpolationMethod(.catmullRom)
        .symbol(by: .value("계열", p.name))            // 심볼 형태로 구분
        .lineStyle(StrokeStyle(lineWidth: 2, dash: p.dashed ? [4,4] : []))
    PointMark(x: .value("월", p.month), y: .value("값", p.value))
    RuleMark(y: .value("목표", target))
        .lineStyle(StrokeStyle(lineWidth: 1, dash: [4, 4]))
        .foregroundStyle(.secondary)
}

// 값 전환 애니메이션 (gentle/snappy spring 토큰)
withAnimation(.spring(duration: 0.3, bounce: 0.15)) {  // snappy preset
    self.data = newData
}

// 선택 / 스크러빙
.chartXSelection(value: $selectedDay)

// Sector (파이/도넛)
Chart(buckets) { b in
    SectorMark(
        angle: .value("비율", b.amount),
        innerRadius: .ratio(0.6),       // 도넛
        angularInset: 1.5
    )
    .foregroundStyle(by: .value("항목", b.category))
}
```

### UIKit

```swift
// UIKit에는 Swift Charts 등가 클래스가 없다 → SwiftUI Chart를 호스팅한다.
import SwiftUI
import Charts

let chart = Chart(data) { item in
    BarMark(x: .value("요일", item.day),
            y: .value("걸음 수", item.steps))
        .foregroundStyle(Color(hex: "#0088FF"))
}
let host = UIHostingController(rootView: chart)
addChild(host)
view.addSubview(host.view)
// Auto Layout으로 배치 (고정 크기는 디자인 가이드 기준; Apple 발표 수치 아님)
```

### Flutter

```dart
// Flutter는 Swift Charts 미지원 → fl_chart 등으로 근사 구현.
// 아래 색/크기는 웹·앱 렌더링 가이드 기본값이며 Apple 권위 수치가 아니다.
BarChart(
  BarChartData(
    barGroups: [
      BarChartGroupData(x: 0, barRods: [
        BarChartRodData(
          toY: 8.0,
          color: const Color(0xFF0088FF), // accents.blue light
          width: 16,
          borderRadius: BorderRadius.circular(4),
        ),
      ]),
    ],
    gridData: FlGridData(
      getDrawingHorizontalLine: (_) =>
          const FlLine(color: Color(0x4A3C3C43), strokeWidth: 0.5), // separator
    ),
    titlesData: const FlTitlesData(/* Dynamic Type 대응: TextStyle 상속 */),
  ),
  // 값 변경 애니메이션: gentle spring 근사
  duration: const Duration(milliseconds: 300),
  curve: Curves.easeOutCubic,
);
```

### CSS / Svelte

```svelte
<script>
  // 차트 크기/막대 두께는 모두 웹 렌더링 가이드 기본값 (Apple 권위 수치 아님).
  export let series = [];        // [{ name, color, dash, points: [...] }]
  export let height = 240;       // 권장 기본 높이
  const gridColor = 'rgba(60,60,67,0.29)';     // separator light
</script>

<figure class="chart"
        role="img"
        aria-label="막대 그래프: 요일별 걸음 수"
        style:height="{height}px">
  <!-- plot area -->
  <svg class="plot" preserveAspectRatio="none">
    <!-- gridlines -->
    <line class="grid" x1="0" y1="50%" x2="100%" y2="50%" />
    <!-- 계열: 색 + 대시/패턴(색만으로 구분 금지) -->
    {#each series as s}
      <polyline points={s.points}
                stroke={s.color}
                stroke-dasharray={s.dash}   /* Differentiate Without Color */
                fill="none" stroke-width="2" />
    {/each}
  </svg>

  <!-- 범례 (항상 형태/대시 단서 동반) -->
  <figcaption class="legend">
    {#each series as s}
      <span class="legend-item">
        <span class="swatch" style:background={s.color}
              style:--dash={s.dash}></span>
        {s.name}
      </span>
    {/each}
  </figcaption>
</figure>

<style>
  .chart { width: 100%; }
  .plot { width: 100%; height: 100%; }

  .grid { stroke: rgba(60, 60, 67, 0.29); stroke-width: 0.5; }
  @media (prefers-color-scheme: dark) {
    .grid { stroke: rgba(84, 84, 88, 0.6); }
  }

  /* 축/범례 텍스트: Dynamic Type 대응 — 고정 px 대신 상대 단위 */
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    font: 13px/1.3 -apple-system, system-ui, sans-serif; /* Footnote 근사 */
    color: rgba(60, 60, 67, 0.6);                         /* labels.secondary */
  }
  @media (prefers-color-scheme: dark) {
    .legend { color: rgba(235, 235, 245, 0.6); }
  }

  /* 값/계열 색 — accent 토큰 사용 */
  .swatch { width: 12px; height: 12px; border-radius: 2px; }

  /* 값 전환: gentle spring 근사 */
  polyline, .swatch {
    transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  }

  /* Increase Contrast: accent를 IC 변형으로 */
  @media (prefers-contrast: more) {
    .grid { stroke: rgba(60, 60, 67, 0.5); }
  }

  /* Reduce Motion: 값 전환 애니메이션 제거 */
  @media (prefers-reduced-motion: reduce) {
    polyline, .swatch { transition: none; }
  }
</style>
```
