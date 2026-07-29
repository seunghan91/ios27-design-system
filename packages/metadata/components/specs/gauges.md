# Gauges Component Spec

> **References**
> - Tokens: `../tokens/colors.json`, `../tokens/spacing.json`, `../tokens/animations.json`
> - Inventory: `../../figma-ios27-pages.md`
> - Parent: `../PLAN.md`
> - Apple HIG: Human Interface Guidelines — "Gauges" (`https://developer.apple.com/design/human-interface-guidelines/gauges`)
> - SwiftUI: `Gauge`, `GaugeStyle` (`https://developer.apple.com/documentation/swiftui/gauge`)
> - Figma: 캡처된 iOS 27 Figma 인벤토리에 Gauge 컴포넌트 노드 없음 (node ID 미상 — 추측 금지)

---

## 1. Overview

iOS 27의 **Gauge** 컴포넌트. **유계(bounded) 범위 안에서 현재 값의 위치를 표시**하는 상태(status) 컴포넌트다. 최소값과 최대값 사이에서 하나의 값(또는 진행 정도)을 시각적으로 나타낸다. SwiftUI `Gauge`로 구현되며, UIKit에는 직접 대응되는 단일 클래스가 없다(`UIProgressView` + 커스텀 드로잉으로 대체).

배터리 잔량, 속도, 온도, 신호 세기, 다운로드 용량 대비 사용량처럼 **"지금 값이 범위의 어디쯤인가"**를 보여줄 때 사용한다.

- **HIG 분류**: Status (상태 표시)
- **SwiftUI**: `Gauge`
- **UIKit**: 전용 클래스 없음 (커스텀)
- **주요 사용처**: Controls(컨트롤 센터), Widgets(위젯), watchOS Complications(컴플리케이션)

### Apple 수치 고지

> Apple은 Gauge에 대해 **공개된 고정 픽셀/포인트 치수, 색상 hex, 애니메이션 duration을 명시하지 않는다.** Gauge는 배치되는 컨텍스트(인라인 텍스트 옆, 위젯, 컴플리케이션, 컨트롤)와 동적 타입 설정에 따라 **자동으로 크기와 두께가 조정**된다.
>
> 이 문서의 모든 픽셀/포인트/duration/hex 수치는 **웹 렌더링을 위한 근사치(approximation for web rendering)**이며, Apple 권위 값이 아니다. tint는 Apple이 권장하는 **시스템 accent 색상 또는 범위 그라데이션** 개념을 토큰으로 매핑한 것이다.

---

## 2. Gauge vs Progress Indicator vs Rating Indicator

세 컴포넌트는 시각적으로 비슷할 수 있으나 **의미(semantics)가 다르다.** 혼동하면 접근성·표현 모두 잘못된다.

| 컴포넌트 | 표현하는 것 | 값의 의미 | 끝(완료) 개념 | 대표 예시 |
|---------|-----------|----------|-------------|----------|
| **Gauge** | 유계 범위 내 **현재 값의 위치** | 측정값/상태 (지속적으로 변동 가능) | 없음 — max는 "완료"가 아니라 "범위의 끝" | 배터리, 속도, 온도, 신호 |
| **Progress Indicator** | **작업(task)의 진행률** | 0 → 완료를 향한 단조 증가 | 있음 — 100%/끝에서 작업 종료 | 다운로드, 업로드, 설치 |
| **Rating Indicator** | 사용자/집계 **평점** | 이산적 등급(별 개수 등) | 없음 — 평가 척도 | 앱 별점, 리뷰 |

**판단 기준**
- 값이 **올라갔다 내려갔다** 할 수 있으면 → Gauge (예: 속도, 온도)
- 값이 **한 방향으로만 끝까지 진행**하고 그 끝이 "완료"이면 → Progress Indicator
- 값이 **평가 척도의 점수**이면 → Rating Indicator

> 참고: 작업 진행률은 `progress-indicators.md`, 평점은 별도 Rating 스펙을 따른다. Gauge를 task progress 용도로 쓰지 말 것.

---

## 3. Styles (GaugeStyle)

SwiftUI `GaugeStyle`로 형태를 선택한다. iOS에서 사용 가능한 주요 스타일은 다음과 같다.

| Style | 형태 | 값 표시 방식 | 주 사용처 |
|-------|------|------------|----------|
| `linearCapacity` | 수평 바(용량형) | 채워진 길이로 값 표현 (트랙 + fill) | 인라인, 폼, 위젯 — "용량 대비 사용량" |
| `accessoryLinear` | 가는 수평 라인 + 마커 | 트랙 위의 마커 위치로 값 표현 | 컴플리케이션, 위젯 보조 영역 |
| `accessoryCircular` | 원호(부분 링) + 마커 | 호 위 마커 위치 + 중앙 라벨 | watchOS 컴플리케이션, 위젯, 컨트롤 |
| `accessoryCircularCapacity` | 원형 링(용량형) | 채워진 호 길이로 값 표현 + 중앙 currentValueLabel | 컴플리케이션, 위젯 — "남은 용량" |

추가 메모
- `linearCapacity` / `accessoryCircularCapacity` = **용량(capacity)형**: 채워진 양(fill)으로 값을 표현한다.
- `accessoryLinear` / `accessoryCircular` = **마커(indicator)형**: 트랙 위 한 점(마커)으로 값을 표현한다.
- `.automatic` 스타일은 컨텍스트(위젯/컴플리케이션/인라인)에 맞는 기본 스타일을 시스템이 선택한다.
- 스타일별 정확한 두께/직경/호 각도는 Apple 미공개 — 시스템이 컨텍스트에 맞춰 결정한다.

---

## 4. Value Model (current / min / max)

Gauge의 핵심은 **하나의 값을 [min, max] 범위에 매핑**하는 것이다.

| 속성 | SwiftUI 인자 | 설명 |
|------|-------------|------|
| 현재 값 | `value:` | 표시할 측정값. min~max 사이로 클램프(권장) |
| 최소값 | `in:` 범위 하한 (`lowerBound`) | 범위 시작. 기본 `0` |
| 최대값 | `in:` 범위 상한 (`upperBound`) | 범위 끝. 기본 `1` |

```swift
// 0...1 기본 범위
Gauge(value: 0.6) { Text("배터리") }

// 명시적 범위
Gauge(value: speed, in: 0...240) {
    Text("속도")
}
```

- `value`가 범위를 벗어나면 시각적으로 양 끝에 고정(clamp)되도록 입력단에서 보정하는 것을 권장한다.
- 범위는 음수 하한도 가능(예: 온도 `-20...40`).

---

## 5. Labels (label / currentValueLabel / markers)

Gauge는 여러 레이블 슬롯을 가진다. 스타일에 따라 표시 여부/위치가 달라진다.

| 슬롯 | SwiftUI | 역할 | 비고 |
|------|---------|------|------|
| `label` | trailing closure (필수) | Gauge가 **무엇을 나타내는지** (예: "배터리") | 접근성 레이블의 기반. 작은 스타일에선 시각적으로 생략될 수 있으나 VoiceOver엔 필요 |
| `currentValueLabel` | `currentValueLabel:` | **현재 값** 텍스트 (예: "60%") | 원형 스타일에서 중앙에 배치되는 경우가 많음 |
| `minimumValueLabel` | `minimumValueLabel:` | 범위 **하한** 표기 (예: "0") | `linearCapacity` 등에서 트랙 왼쪽 |
| `maximumValueLabel` | `maximumValueLabel:` | 범위 **상한** 표기 (예: "100") | 트랙 오른쪽 |
| markers | (스타일 내장) | 호/트랙 위의 눈금·현재 값 마커 | 마커형 스타일에서 값 위치 점 |

```swift
Gauge(value: current, in: 0...100) {
    Text("BPM")                       // label
} currentValueLabel: {
    Text("\(Int(current))")           // currentValueLabel
} minimumValueLabel: {
    Text("0")                         // minimumValueLabel
} maximumValueLabel: {
    Text("100")                       // maximumValueLabel
}
```

---

## 6. Tint (단색 accent 또는 범위 그라데이션)

Gauge의 색상은 두 가지 방식으로 지정한다.

### 6.1 단색 tint (accent 토큰)

기본은 시스템 accent 색상. 토큰으로 매핑한다.

| 의미 | 토큰 | Light (근사) | Dark (근사) |
|------|------|-------------|-------------|
| 기본 강조 | `accents.blue` | `#0088ff` | `#0091ff` |
| 양호/안전 | `accents.green` | `#34c759` | `#30d158` |
| 경고/위험 | `accents.red` | `#ff3b30` | `#ff453a` |
| 트랙(미채움) | `fills.tertiary` | `rgba(118,118,128,0.12)` | `rgba(118,118,128,0.24)` |

> 위 hex/rgba는 웹 렌더링용 근사치이며 Apple 권위 값이 아니다. tint는 컴포넌트의 의미(상태)에 맞는 단일 accent를 우선한다.

### 6.2 범위 그라데이션 (Gradient)

값에 따라 색이 변하는 척도(예: 약함→강함, 정상→위험)를 표현할 때 `tint`에 `Gradient`를 전달한다.

```swift
Gauge(value: signal, in: 0...1) {
    Text("신호")
}
.tint(Gradient(colors: [.red, .orange, .green]))  // 범위 그라데이션
```

- 그라데이션은 **범위 전체에 걸친 의미 변화**를 나타낼 때만 사용한다(예: 심박존, 신호 세기).
- 단순 "값 위치"만 보여줄 때는 단색 accent가 더 명확하다.
- 그라데이션 정지점(stop)의 정확한 위치/색은 Apple 미공개 — 도메인 의미에 맞게 디자이너가 정의(근사).

---

## 7. Where Used

| 컨텍스트 | 사용 패턴 | 권장 스타일 |
|---------|----------|-----------|
| **Controls (컨트롤 센터)** | 밝기/볼륨/타이머 등 상태 미리보기 | `accessoryCircular`, `linearCapacity` |
| **Widgets (위젯)** | 배터리·활동·재고 등 한눈에 보는 상태 | `accessoryCircularCapacity`, `linearCapacity`, `accessoryLinear` |
| **watchOS Complications (컴플리케이션)** | 작은 공간에 값+범위 압축 표시 | `accessoryCircular`, `accessoryLinear`, `accessoryCircularCapacity` |
| **In-app inline** | 폼/리스트 행 안에서 측정값 표시 | `accessoryLinear`, `linearCapacity` |

- 작은 컨텍스트(컴플리케이션/위젯 보조)일수록 accessory* 스타일을 쓴다.
- 큰 영역·"용량" 의미일 때 `*Capacity` 스타일을 쓴다.

---

## 8. State / Value Transitions

Gauge는 작업 완료 상태가 없다. 값이 **지속적으로 갱신**될 뿐이다.

```
value 변경 ──→ 마커/fill 위치를 새 값으로 이동 (부드러운 보간)
범위 경계 도달 ──→ 양 끝에 클램프 (오버플로우 없음)
tint 그라데이션 사용 시 ──→ 값 위치의 색이 그라데이션을 따라 변화
```

- "완료(100%)"는 **범위의 끝**일 뿐, 작업 종료가 아니다. 끝에서 fade out 하거나 체크마크로 바꾸지 **않는다**(그건 Progress Indicator 동작).
- 값이 자주 바뀌면 접근성 트레잇 `.updatesFrequently`를 고려한다.

---

## 9. Animation

> 모든 duration/easing은 **웹 렌더링용 근사치**다. Apple은 Gauge 전용 애니메이션 타이밍을 공개하지 않는다.

| 속성 | 값 (근사) |
|------|----------|
| 값 변화 보간 | `ease-out`, ~0.25–0.4s (값 변화량에 비례) |
| 원형 호 채움 | 호 각도 보간, `linear` 또는 `ease-out` |
| 마커 이동 | 위치 보간, `ease-out` |

빈번히 갱신되는 실시간 값(속도계 등)은 애니메이션을 짧게(<0.2s) 두거나 생략해 지연 인상을 피한다.

---

## 10. Accessibility

Gauge는 **값과 범위를 함께 알려야** 한다. "60"만 읽으면 의미가 불완전하다("60 / 100"이어야 함).

| 속성 | 값 |
|------|-----|
| `accessibilityLabel` | Gauge가 나타내는 대상 ("배터리", "속도") — `label` 슬롯 기반 |
| `accessibilityValue` | **현재 값 + 범위 문맥** ("60%", "100 중 60", "240 중 80 km/h") |
| `accessibilityTraits` | 값이 자주 변하면 `.updatesFrequently` |
| 단위 안내 | 값에 단위 포함 ("80 킬로미터 매시") — 숫자만 읽지 않기 |

```swift
Gauge(value: speed, in: 0...240) {
    Text("속도")
} currentValueLabel: {
    Text("\(Int(speed))")
}
.accessibilityLabel("속도")
.accessibilityValue("240 중 \(Int(speed)) 킬로미터 매시")
```

- 색(그라데이션)으로만 상태(정상/위험)를 전달하지 말고, 값/단위 텍스트로도 전달한다(색각 이상 대응).
- 동일 화면에 Gauge가 여러 개면 각각의 `accessibilityLabel`로 구분한다.

---

## 11. Framework Notes

### SwiftUI

```swift
// linearCapacity — 용량형 수평 바
Gauge(value: usedGB, in: 0...256) {
    Text("저장 공간")
} currentValueLabel: {
    Text("\(Int(usedGB)) GB")
} minimumValueLabel: {
    Text("0")
} maximumValueLabel: {
    Text("256")
}
.gaugeStyle(.linearCapacity)
.tint(.blue)   // accents.blue

// accessoryCircular — 원호 + 마커 (컴플리케이션/위젯)
Gauge(value: heartRate, in: 40...200) {
    Text("BPM")
} currentValueLabel: {
    Text("\(Int(heartRate))")
}
.gaugeStyle(.accessoryCircular)
.tint(Gradient(colors: [.green, .yellow, .red]))  // 범위 그라데이션

// accessoryCircularCapacity — 원형 링 용량형
Gauge(value: battery, in: 0...1) {
    Text("배터리")
} currentValueLabel: {
    Text(battery, format: .percent)
}
.gaugeStyle(.accessoryCircularCapacity)
.tint(.green)  // accents.green

// accessoryLinear — 가는 라인 + 마커
Gauge(value: signal, in: 0...1) {
    Text("신호")
}
.gaugeStyle(.accessoryLinear)
```

### UIKit

```swift
// UIKit에는 Gauge 전용 클래스가 없다.
// - 수평 용량형: UIProgressView로 근사 가능 (단, 의미상 '작업 진행률'이 아님에 주의)
// - 원형/마커형: CAShapeLayer로 호(arc)를 직접 드로잉하거나
//   SwiftUI Gauge를 UIHostingController로 임베드하는 것을 권장.
```

### CSS / Svelte (웹 근사 구현)

> 아래 수치는 모두 **웹 렌더링용 근사치**다. Apple 권위 값 아님.

```svelte
<script>
  // 공통
  export let value = 0;      // 현재 값
  export let min = 0;
  export let max = 1;
  export let style = 'accessoryCircular'; // linearCapacity | accessoryLinear | accessoryCircular | accessoryCircularCapacity
  export let label = '';
  $: ratio = Math.min(1, Math.max(0, (value - min) / (max - min)));
  $: percent = Math.round(ratio * 100);
</script>

<!-- linearCapacity: 용량형 수평 바 -->
{#if style === 'linearCapacity'}
  <div class="gauge-linear" role="meter"
       aria-label={label}
       aria-valuenow={value} aria-valuemin={min} aria-valuemax={max}
       aria-valuetext="{value} / {max}">
    <span class="bound">{min}</span>
    <div class="track"><div class="fill" style:width="{ratio * 100}%" /></div>
    <span class="bound">{max}</span>
  </div>

<!-- accessoryCircular / accessoryCircularCapacity: 원형 -->
{:else if style.startsWith('accessoryCircular')}
  <div class="gauge-circular" role="meter"
       aria-label={label}
       aria-valuenow={value} aria-valuemin={min} aria-valuemax={max}
       aria-valuetext="{value} / {max}">
    <svg viewBox="0 0 100 100">
      <!-- 약 270도 호 (accessory 스타일 근사) -->
      <circle class="c-track" cx="50" cy="50" r="42"
        stroke-dasharray="198 264" transform="rotate(135 50 50)" />
      <circle class="c-fill" cx="50" cy="50" r="42"
        stroke-dasharray="{ratio * 198} 264" transform="rotate(135 50 50)" />
    </svg>
    <span class="center">{percent}%</span>
  </div>

<!-- accessoryLinear: 가는 라인 + 마커 -->
{:else}
  <div class="gauge-acc-linear" role="meter"
       aria-label={label}
       aria-valuenow={value} aria-valuemin={min} aria-valuemax={max}
       aria-valuetext="{value} / {max}">
    <div class="acc-track"><div class="marker" style:left="{ratio * 100}%" /></div>
  </div>
{/if}

<style>
  /* 아래 px/색상은 웹 근사치 (Apple 미공개) */

  /* linearCapacity */
  .gauge-linear { display: flex; align-items: center; gap: 8px; }
  .gauge-linear .bound { font-size: 13px; color: rgba(60,60,67,0.6); }
  .track {
    flex: 1; height: 6px; border-radius: 3px;
    background: rgba(118,118,128,0.12); overflow: hidden;
  }
  .fill { height: 100%; border-radius: 3px; background: #0088ff; }

  /* accessoryCircular* */
  .gauge-circular { position: relative; width: 56px; height: 56px; }
  .gauge-circular svg { width: 100%; height: 100%; }
  .c-track, .c-fill {
    fill: none; stroke-width: 8; stroke-linecap: round;
  }
  .c-track { stroke: rgba(118,118,128,0.12); }
  .c-fill  { stroke: #0088ff; }
  .center {
    position: absolute; inset: 0; display: grid; place-items: center;
    font-size: 13px; color: rgba(60,60,67,0.6);
  }

  /* accessoryLinear */
  .acc-track {
    position: relative; height: 4px; border-radius: 2px;
    background: rgba(118,118,128,0.12);
  }
  .marker {
    position: absolute; top: 50%; width: 6px; height: 12px;
    border-radius: 3px; background: #0088ff;
    transform: translate(-50%, -50%);
  }

  @media (prefers-color-scheme: dark) {
    .track, .c-track, .acc-track { background: rgba(118,118,128,0.24); }
    .c-track { stroke: rgba(118,118,128,0.24); }
    .fill, .c-fill { background: #0091ff; }
    .c-fill { stroke: #0091ff; }
    .marker { background: #0091ff; }
    .gauge-linear .bound, .center { color: rgba(235,235,245,0.6); }
  }
</style>
```

> 웹에서는 `role="meter"`(유계 범위 내 측정값)가 Gauge의 의미에 정확히 대응한다. 작업 진행률을 뜻하는 `role="progressbar"`와 혼동하지 말 것. `aria-valuetext`로 "값 / 범위"를 함께 제공한다.
