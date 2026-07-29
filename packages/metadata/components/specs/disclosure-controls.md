# Disclosure Controls — iOS 27 컴포넌트 스펙

> **References**
> - Tokens: `../tokens/colors.json`, `../tokens/spacing.json`, `../tokens/animations.json`
> - Inventory: `../../figma-ios27-pages.md`
> - Parent: `../PLAN.md`
> - 관련 스펙: `./list-row.md` (Disclosure는 `_Trailing` accessory의 한 타입), `./button.md`
> - Apple HIG: "Disclosure controls" (Components → Menus and actions)
> - Figma (최후 수단): Disclosure는 단독 컴포넌트 세트가 아니라 List Row의 `_Trailing` (`212:117586`) 내부 variant로 존재한다. 단독 node ID는 존재하지 않으므로 부여하지 않는다.

---

## 1. Overview

Disclosure control은 "지금 보이지 않는 콘텐츠가 더 있다"는 것을 알리고, 그 콘텐츠로 이동하거나 그 콘텐츠를 펼치는 컨트롤이다. iOS 27에서 disclosure는 두 가지 의미적으로 **완전히 다른** 동작으로 나뉜다. 이 둘을 시각·동작·접근성 모두에서 구분하는 것이 이 스펙의 핵심이다.

| 구분 | 명칭 | 글리프 | 동작 | 결과 |
|------|------|--------|------|------|
| **A. 네비게이션 디스클로저** | Disclosure **indicator** (chevron) | `chevron.right` → "›" (trailing) | 탭하면 **새 화면을 push** | 상세 화면으로 이동 (계층 이동) |
| **B. 확장 디스클로저** | Disclosure **triangle** / `DisclosureGroup` | `chevron.right`(닫힘) → `chevron.down`(열림) 회전 | 탭하면 **제자리에서 펼침/접음** | 같은 화면 안에서 하위 콘텐츠 reveal |

> ⚠️ **핵심 규칙**: "›"(오른쪽 chevron)가 trailing에 고정되어 있으면 → **이동(navigation)**. "›"가 탭 시 90° 회전하여 아래(↓)를 가리키면 → **확장(expansion)**. 사용자는 글리프 방향과 위치로 두 동작을 즉시 구별한다. 같은 행에서 두 의미를 섞지 말 것.

### 두 패턴이 사는 곳

| 패턴 | 사용 컨테이너 | iOS 대응 |
|------|-------------|---------|
| A. Navigation disclosure | Grouped List / Settings 행, `NavigationLink` | `UITableViewCell.accessoryType = .disclosureIndicator`, SwiftUI `NavigationLink` |
| B. Expansion disclosure | Grouped List / Form 섹션, 인라인 트리 | SwiftUI `DisclosureGroup`, AppKit `NSOutlineView` triangle |

---

## 2. Dimensions

### A. Disclosure Indicator (chevron, navigation)

| 속성 | 값 | 비고 |
|------|-----|------|
| **글리프** | `chevron.right` (SF Symbol) | "›" 형태 |
| **글리프 시각 크기** | 약 12~14pt (caption 스케일) | List Row 기준 `imageScale(.small)` |
| **컬러** | `labels.tertiary` (회색) | 강조 아님 — 보조 어포던스 |
| **trailing 위치** | 행 trailing edge에서 안쪽으로 16pt | `spacing.components.listRow.paddingHorizontal` |
| **터치 타겟** | 행 전체 (최소 44×44pt) | indicator 자체가 아니라 **행 전체**가 탭 대상 |

### B. Disclosure Triangle / DisclosureGroup (expansion)

| 속성 | 값 | 비고 |
|------|-----|------|
| **글리프** | `chevron.right`(닫힘) / `chevron.down`(열림) | 회전으로 표현 (아래 §6 참조) |
| **글리프 시각 크기** | 약 12~14pt | 라벨 텍스트 스타일과 정렬 |
| **컬러 (시스템 기본)** | `labels.secondary` ~ `accents.blue` (플랫폼/컨텍스트별) | iOS Form에서는 보통 `labels.tertiary`/`secondary` |
| **헤더 행 높이** | 44pt (기본 List Row와 동일) | `spacing.components.listRow.heightRegular` |
| **chevron ↔ 라벨 gap** | 8pt | `spacing.inset.xs` |
| **펼쳐진 자식 들여쓰기 (nesting)** | 부모 leading + 16~20pt | 계층마다 누적 (§5 참조) |
| **터치 타겟** | 헤더 행 전체 (최소 44×44pt) | triangle 단독이 아니라 헤더 전체 탭 |

> Apple은 disclosure 글리프의 정확한 pt 수치(예: chevron 두께·정확한 box 크기)를 별도 공개하지 않는다. 위 시각 크기는 SF Symbols의 caption/footnote 스케일에 맞춘 **web 렌더링용 근사치(approximation for web rendering)**이며 Apple 권위 수치가 아니다.

---

## 3. Variants 표

### A. Navigation Disclosure (List Row `_Trailing` = Disclosure)

| Variant | 설명 | trailing 구성 |
|---------|------|--------------|
| Disclosure (기본) | "›"만 표시 | `chevron.right` |
| Disclosure + Detail | trailing 텍스트(현재 값) + "›" | `detail` 텍스트 → 8pt → `chevron.right` |
| Disclosure (Tall) | Tall 행(58/68pt)에서의 disclosure | 동일, 행 높이만 다름 |

### B. Expansion Disclosure (DisclosureGroup)

| Variant | 상태 | 글리프 방향 | 자식 영역 |
|---------|------|-----------|----------|
| Collapsed | 접힘 (기본) | `chevron.right` ("›", 0°) | 숨김 (높이 0) |
| Expanded | 펼침 | `chevron.down` ("›" 90° 회전) | 표시 |
| Nested (다단계) | 부모-자식 트리 | 각 레벨 독립 상태 | 들여쓰기 누적 |
| Disabled | 비활성 | 회색, 회전 불가 | 토글 불가 |

---

## 4. 색상 토큰 매핑

### A. Navigation Disclosure Indicator

| 요소 | 토큰 | Light | Dark |
|------|------|-------|------|
| **Chevron "›"** | `labels.tertiary` | `rgba(60,60,67,0.3)` | `rgba(235,235,245,0.3)` |
| **trailing Detail 텍스트** | `labels.secondary` | `rgba(60,60,67,0.6)` | `rgba(235,235,245,0.7)` |
| **행 Highlighted(눌림) 배경** | `fills.tertiary` | `rgba(118,118,128,0.12)` | `rgba(118,118,128,0.24)` |

### B. Expansion Disclosure (DisclosureGroup)

| 요소 | 토큰 | Light | Dark |
|------|------|-------|------|
| **Chevron (접힘/펼침)** | `labels.tertiary` (Form 기본) | `rgba(60,60,67,0.3)` | `rgba(235,235,245,0.3)` |
| **헤더 라벨 텍스트** | `labels.primary` | `#000000` | `#ffffff` |
| **헤더 Highlighted 배경** | `fills.tertiary` | `rgba(118,118,128,0.12)` | `rgba(118,118,128,0.24)` |
| **자식 영역 배경 (Grouped)** | `backgroundsGrouped.secondary` | `#ffffff` | `#1c1c1e` |
| **구분선 (Separator)** | `separators.nonOpaque` | `rgba(0,0,0,0.12)` | `rgba(255,255,255,0.17)` |
| **Disabled chevron/라벨** | `labels.quaternary` | `rgba(60,60,67,0.18)` | `rgba(235,235,245,0.16)` |

> 참고: AppKit `NSOutlineView`의 disclosure triangle처럼 컨트롤이 **강조 컬러(accent)**로 렌더되는 컨텍스트도 있다. iOS Form/List 인라인 disclosure는 일반적으로 회색(`labels.tertiary`)을 사용한다. 컨텍스트별로 `accents.blue` (`#0088ff` light / `#0091ff` dark)를 적용할 수 있다.

---

## 5. 레이아웃 & Nesting (Grouped List / Form)

### 들여쓰기 규칙

```
Grouped List / Form
└─ Section
   ├─ [Disclosure Header]  ▸ "고급 설정"        (leading inset 16pt)
   │   └─ (Expanded 시) 자식 행들              (leading inset 16+20 = 36pt)
   │      ├─ [Disclosure Header]  ▸ "더 세부"  (leading inset 36pt)
   │      │   └─ (Expanded 시) 손자 행들        (leading inset 36+20 = 56pt)
   │      └─ 일반 행
   └─ ...
```

| 속성 | 값 | 토큰 |
|------|-----|------|
| **1단계 leading inset** | 16pt | `spacing.components.listRow.paddingHorizontal` |
| **단계별 추가 들여쓰기** | 16~20pt / 레벨 | (누적) |
| **chevron → 라벨 gap** | 8pt | `spacing.inset.xs` |
| **자식 영역 separator inset** | 부모 leading 정렬 | `list-row.md` separator 규칙 따름 |

### 중첩 권장 사항

- **2단계까지 권장**, 3단계 이상은 정보 구조 재검토 신호. 깊은 트리는 navigation disclosure(화면 push)로 분리하는 편이 인지 부하가 낮다.
- 한 섹션 안에서 navigation(A)과 expansion(B)을 **혼용하지 말 것**. 사용자가 동일한 "›" 글리프에서 서로 다른 결과를 기대하게 만든다.
- Form에서 expansion disclosure로 펼쳐지는 콘텐츠는 부모와 같은 grouped 배경 안에 들어가 시각적으로 같은 카드에 속함을 보여준다.

---

## 6. 상태 전환 & 애니메이션 스펙

### A. Navigation Disclosure (push)

push 자체는 컨트롤이 아니라 navigation stack의 화면 전환 애니메이션이다. chevron은 정적이며 회전하지 않는다.

| 상태 | chevron | 행 배경 |
|------|---------|--------|
| Default | "›" (`chevron.right`) | 투명 |
| Highlighted(누름) | 동일 | `fills.tertiary` (즉시, 0s) |
| Tap 확정 | — | 표준 navigation push 전환 (slide-in from trailing) |

### B. Expansion Disclosure (펼침/접음) — 핵심 애니메이션

> 사용 토큰: gentle spring (`animations.json → spring.gentle` 계열). Apple은 SwiftUI `DisclosureGroup`의 정확한 spring 파라미터(response/dampingFraction)를 공개하지 않으므로, 아래 CSS 값은 **web 렌더링용 근사치(approximation for web rendering)**다.

```
펼침 (Collapse → Expand):
1. Chevron 회전: 0° → 90° (›  →  ⌄)        gentle spring, ≈0.3s
2. 자식 영역 높이: 0 → contentHeight        gentle spring, ≈0.3s
3. 자식 영역 opacity: 0 → 1                 ease-out, ≈0.2s (회전과 동시 시작)

접음 (Expand → Collapse):
1. Chevron 회전: 90° → 0° (⌄  →  ›)        gentle spring, ≈0.25s
2. 자식 영역 높이: contentHeight → 0        gentle spring, ≈0.25s
3. 자식 영역 opacity: 1 → 0                 ease-in, ≈0.15s
```

#### Chevron 회전 (CSS 근사)

```css
.disclosure-chevron {
  display: inline-block;
  color: rgba(60, 60, 67, 0.3); /* labels.tertiary light */
  transition: transform 0.3s cubic-bezier(0.34, 1.2, 0.64, 1.0); /* gentle spring 근사 */
  transform: rotate(0deg); /* 닫힘: › */
}
.disclosure-group[aria-expanded="true"] .disclosure-chevron {
  transform: rotate(90deg); /* 열림: ⌄ */
}
```

#### 자식 영역 펼침 (CSS 근사)

```css
.disclosure-content {
  overflow: hidden;
  display: grid;
  grid-template-rows: 0fr; /* 닫힘 */
  opacity: 0;
  transition:
    grid-template-rows 0.3s cubic-bezier(0.34, 1.2, 0.64, 1.0), /* gentle spring 근사 */
    opacity 0.2s ease-out;
}
.disclosure-group[aria-expanded="true"] .disclosure-content {
  grid-template-rows: 1fr; /* 열림 */
  opacity: 1;
}
.disclosure-content > * { min-height: 0; }
```

> `grid-template-rows: 0fr → 1fr` 기법은 콘텐츠 높이를 미리 측정하지 않고도 부드러운 높이 전환을 만든다(modern CSS). 미지원 브라우저에서는 `max-height` 또는 JS 측정 기반 height로 대체한다.

---

## 7. 접근성

### 공통

| 항목 | 요구사항 |
|------|---------|
| **최소 터치 타겟** | 44×44pt — chevron 글리프가 작아도 **행/헤더 전체**가 탭 영역 |
| **색상 대비** | chevron은 보조 어포던스(회색)지만 동작은 라벨 + role로 전달 — 글리프 단독에 의미를 의존하지 않음 |
| **Dynamic Type** | 라벨 텍스트 Dynamic Type 지원, chevron은 텍스트 스케일에 맞춰 함께 확대 |
| **감소된 모션** | `prefers-reduced-motion: reduce` 시 chevron 회전·높이 전환을 즉시(0s)로 |

### A. Navigation Disclosure (push)

| 항목 | 요구사항 |
|------|---------|
| **role** | `role="button"` 또는 `role="link"` (계층 이동이므로 link 의미가 더 정확) |
| **VoiceOver 동작 힌트** | "버튼" / "이동" — 탭 시 새 화면으로 간다는 것을 암시 |
| **chevron aria** | 글리프는 `aria-hidden="true"` (장식). 의미는 행 라벨이 전달 |
| **trailing Detail 값** | accessible name에 포함 (예: "Wi-Fi, 켜짐, 버튼") |

### B. Expansion Disclosure (DisclosureGroup)

| 항목 | 요구사항 |
|------|---------|
| **role** | 트리거에 `role="button"` + `aria-expanded` |
| **상태 노출** | `aria-expanded="true|false"` — VoiceOver가 "펼침/접힘(expanded/collapsed)" 상태를 읽음 |
| **연결** | `aria-controls`로 트리거 → 자식 영역 연결 |
| **VoiceOver 안내** | iOS: "이중 탭하여 펼치기/접기" 형태의 힌트가 상태에 따라 자동 갱신 |
| **포커스 관리** | 펼침 시 자식 콘텐츠가 접근성 트리에 추가, 접음 시 제거(`hidden`)되어 VoiceOver가 숨은 콘텐츠를 읽지 않도록 |
| **키보드** | Enter/Space로 토글 가능, 트리거는 `tabindex="0"` |

---

## 8. 프레임워크 구현 참고

### A. Navigation Disclosure — Svelte 5 (웹/Tauri)

> 단독 컴포넌트라기보다 `list-row.md`의 `trailing = 'disclosure'`와 동일하다. 핵심만 발췌한다.

```svelte
<script lang="ts">
  let { title, detail = '', onclick }:
    { title: string; detail?: string; onclick?: () => void } = $props();
</script>

<a
  class="nav-disclosure-row"
  role="link"
  tabindex="0"
  onclick={onclick}
  onkeydown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && onclick) { e.preventDefault(); onclick(); } }}
>
  <span class="row-title">{title}</span>
  {#if detail}<span class="row-detail">{detail}</span>{/if}
  <span class="disclosure-chevron" aria-hidden="true">›</span>
</a>

<style>
  .nav-disclosure-row {
    display: flex; align-items: center; gap: 8px;
    min-height: 44px; padding: 11px 16px;
    text-decoration: none; color: inherit; cursor: pointer;
  }
  .nav-disclosure-row:active { background: rgba(118,118,128,0.12); } /* fills.tertiary */
  .row-title  { flex: 1; font-size: 17px; letter-spacing: -0.43px; color: #000; } /* labels.primary */
  .row-detail { font-size: 17px; color: rgba(60,60,67,0.6); }                     /* labels.secondary */
  .disclosure-chevron { font-size: 20px; line-height: 1; color: rgba(60,60,67,0.3); } /* labels.tertiary */
  .nav-disclosure-row:focus-visible { outline: 2px solid #0088ff; outline-offset: -2px; }
  @media (prefers-color-scheme: dark) {
    .nav-disclosure-row:active { background: rgba(118,118,128,0.24); }
    .row-title  { color: #fff; }
    .row-detail { color: rgba(235,235,245,0.7); }
    .disclosure-chevron { color: rgba(235,235,245,0.3); }
  }
</style>
```

### B. Expansion Disclosure (DisclosureGroup) — Svelte 5

```svelte
<script lang="ts">
  let { title, expanded = $bindable(false) }:
    { title: string; expanded?: boolean } = $props();
  const contentId = `disclosure-${crypto.randomUUID()}`;
</script>

<div class="disclosure-group" aria-expanded={expanded}>
  <button
    class="disclosure-header"
    aria-expanded={expanded}
    aria-controls={contentId}
    onclick={() => (expanded = !expanded)}
  >
    <span class="disclosure-chevron" aria-hidden="true">›</span>
    <span class="disclosure-label">{title}</span>
  </button>

  <div class="disclosure-content" id={contentId} role="group" hidden={!expanded}>
    <div class="disclosure-content-inner">
      <slot />
    </div>
  </div>
</div>

<style>
  .disclosure-header {
    display: flex; align-items: center; gap: 8px;
    width: 100%; min-height: 44px; padding: 11px 16px;
    background: transparent; border: 0; cursor: pointer; text-align: left;
  }
  .disclosure-header:active { background: rgba(118,118,128,0.12); } /* fills.tertiary */
  .disclosure-header:focus-visible { outline: 2px solid #0088ff; outline-offset: -2px; }

  .disclosure-label { flex: 1; font-size: 17px; letter-spacing: -0.43px; color: #000; } /* labels.primary */

  .disclosure-chevron {
    font-size: 18px; line-height: 1; color: rgba(60,60,67,0.3); /* labels.tertiary */
    transition: transform 0.3s cubic-bezier(0.34, 1.2, 0.64, 1.0); /* gentle spring 근사 */
    transform: rotate(0deg);
  }
  .disclosure-group[aria-expanded="true"] .disclosure-chevron { transform: rotate(90deg); }

  /* 0fr → 1fr 높이 전환 (modern CSS). hidden 속성은 reduced-motion/JS off fallback용 */
  .disclosure-content {
    display: grid; grid-template-rows: 0fr; overflow: hidden; opacity: 0;
    transition:
      grid-template-rows 0.3s cubic-bezier(0.34, 1.2, 0.64, 1.0),
      opacity 0.2s ease-out;
  }
  .disclosure-content[hidden] { display: grid; } /* 전환을 위해 grid 유지 */
  .disclosure-group[aria-expanded="true"] .disclosure-content {
    grid-template-rows: 1fr; opacity: 1;
  }
  .disclosure-content-inner { min-height: 0; padding-left: 36px; } /* 1단계 nesting 들여쓰기 16+20 */

  @media (prefers-color-scheme: dark) {
    .disclosure-header:active { background: rgba(118,118,128,0.24); }
    .disclosure-label  { color: #fff; }
    .disclosure-chevron { color: rgba(235,235,245,0.3); }
  }
  @media (prefers-reduced-motion: reduce) {
    .disclosure-chevron, .disclosure-content { transition: none; }
  }
</style>
```

### Flutter (Expansion)

```dart
// iOS 27 스타일 DisclosureGroup (확장형)
class IOSDisclosureGroup extends StatefulWidget {
  final String title;
  final List<Widget> children;
  const IOSDisclosureGroup({required this.title, required this.children, super.key});
  @override
  State<IOSDisclosureGroup> createState() => _IOSDisclosureGroupState();
}

class _IOSDisclosureGroupState extends State<IOSDisclosureGroup>
    with SingleTickerProviderStateMixin {
  bool _expanded = false;

  @override
  Widget build(BuildContext context) {
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final chevronColor = isDark
        ? const Color(0xFFEBEBF5).withOpacity(0.3)
        : const Color(0xFF3C3C43).withOpacity(0.3); // labels.tertiary

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Semantics(
          button: true,
          expanded: _expanded, // VoiceOver expanded/collapsed
          child: InkWell(
            onTap: () => setState(() => _expanded = !_expanded),
            child: Container(
              constraints: const BoxConstraints(minHeight: 44),
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 11),
              child: Row(
                children: [
                  AnimatedRotation(
                    turns: _expanded ? 0.25 : 0.0, // 90° = 0.25 turn
                    duration: const Duration(milliseconds: 300),
                    curve: Curves.easeOutBack, // gentle spring 근사
                    child: Icon(CupertinoIcons.chevron_right, size: 14, color: chevronColor),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(widget.title,
                      style: TextStyle(
                        fontSize: 17, letterSpacing: -0.43,
                        color: isDark ? Colors.white : Colors.black, // labels.primary
                      )),
                  ),
                ],
              ),
            ),
          ),
        ),
        AnimatedCrossFade(
          firstChild: const SizedBox(width: double.infinity, height: 0),
          secondChild: Padding(
            padding: const EdgeInsets.only(left: 36), // nesting 들여쓰기
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: widget.children),
          ),
          crossFadeState: _expanded ? CrossFadeState.showSecond : CrossFadeState.showFirst,
          duration: const Duration(milliseconds: 300),
        ),
      ],
    );
  }
}
```

### SwiftUI (참고용)

```swift
// A. Navigation disclosure — push (계층 이동)
NavigationLink {
  WiFiDetailView()
} label: {
  HStack {
    Text("Wi-Fi")
    Spacer()
    Text("MyNetwork").foregroundStyle(.secondary)
  }
}
// NavigationLink가 trailing "›" disclosure indicator를 자동 표시한다.
// chevron을 직접 그리지 말 것.

// B. Expansion disclosure — 제자리 펼침
Form {
  DisclosureGroup("고급 설정") {
    Toggle("실험적 기능", isOn: $experimental)
    Stepper("재시도 횟수: \(retries)", value: $retries, in: 0...5)
  }
  // 시스템이 chevron 회전 + gentle spring 펼침/접음을 자동 처리.
  // 정확한 spring 파라미터는 Apple 비공개.
}
.formStyle(.grouped)

// 외부 상태로 제어 (다단계 nesting 시 각 레벨 독립 바인딩)
DisclosureGroup("부모", isExpanded: $parentExpanded) {
  DisclosureGroup("자식", isExpanded: $childExpanded) {
    Text("손자 콘텐츠")
  }
}
```

---

## 9. 설계 체크리스트

- [ ] 이 disclosure는 **이동(navigation)**인가 **확장(expansion)**인가를 먼저 결정했는가? (둘을 한 행에서 섞지 않음)
- [ ] Navigation: chevron은 정적 "›", 행 전체가 link/button, chevron은 `aria-hidden`.
- [ ] Expansion: chevron이 90° 회전, 트리거에 `aria-expanded` + `aria-controls`, 접힘 시 자식 영역 접근성 트리에서 제거.
- [ ] 펼침/접음에 gentle spring 토큰 사용. CSS 수치는 web 근사치임을 명시(Apple 비공개).
- [ ] Nesting 2단계 이내. 깊어지면 navigation으로 분리.
- [ ] 터치 타겟 44×44pt (글리프가 아니라 행 전체).
- [ ] `prefers-reduced-motion: reduce` 시 회전·높이 전환 즉시.
- [ ] Dynamic Type / 다크모드 토큰 매핑 반영.
