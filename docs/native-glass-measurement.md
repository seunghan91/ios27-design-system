# Measuring the native Liquid Glass material

The kit does not expose the material's blur radius, and it cannot express refraction
at all, so several web-facing numbers in `materials.json` were guesses. This is how
they were replaced with measurements, and how to redo it.

## Method

`tools/glass-probe.swift` renders eight bands of known colour and lays two panels
across all of them — `.glassEffect(.regular)` and `.glassEffect(.clear)`. Because each
panel crosses every band, one screenshot gives each colour both direct and
through-glass.

```bash
# build for a simulator with a Liquid Glass runtime (iOS 26+), install, screenshot
xcrun simctl install <UDID> GlassProbe.app
xcrun simctl launch  <UDID> dev.probe.GlassProbe
xcrun simctl io      <UDID> screenshot native.png
```

### Solving the veil

Compositing is `O = a·T + (1−a)·B`. The black and white bands give two equations, so:

```
(1 − a)·255 = O_white − O_black
```

Saturation cannot contaminate this: it leaves pure black and pure white unchanged.

### Solving the blur

Fit the black|white boundary profile *inside* the panel to a Gaussian step response,
`0.5·(1 + erf((x − x₀) / (σ√2)))`, by least squares over the whole profile. Do not use
a 10–90% width shortcut — behind a 72% veil the lower-contrast boundaries lose
amplitude and that estimator collapses (it returned 152–278px where the fit returns
16px). Fit a control region outside the panel as well; it should return σ ≈ 0, which
is what validates the measurement.

CSS `blur(L)` takes **L as the standard deviation**, not twice it —
[filter-effects-1](https://drafts.csswg.org/filter-effects-1/#funcdef-filter-blur):
"The passed parameter defines the value of the standard deviation to the Gaussian
function." Convert device pixels to points by dividing by the screenshot scale (3 on
a @3x device).

One reviewer claimed browsers diverge from the spec here and implement sigma = L/2
"for compatibility with other graphics software," which would put every radius below
at half its correct value. Measured instead of argued: a step edge under
`filter: blur(10px)` and `blur(20px)` was rendered in headless Chrome 150 and fitted
the same way, giving sigma 9.70 and 19.70 (sigma/L = 0.970 and 0.985). Chrome
implements sigma = L. The L/2 figure is the convention for `box-shadow`'s blur-radius,
which is a different property.

## Results — iOS 26.5 simulator, iPhone 17 Pro, @3x

| | veil alpha (R, G, B) | mean | tint | σ | CSS equivalent |
|---|---|---|---|---|---|
| `.glassEffect(.regular)` | 0.718 / 0.729 / 0.741 | **0.729** | (248,243,239) | 5.40pt | `blur(5.4px)` |
| `.glassEffect(.clear)` | 0.075 / 0.075 / 0.075 | **0.075** | white | 1.37pt | `blur(1.4px)` |
| control, outside panel | — | — | — | 0.17pt | ≈ 0 |

Fit rmse 0.017 / 0.021 on normalised profiles. Solve every channel, not just red —
the veil is very slightly warm, so red alone reads 0.718 where the mean is 0.729. The
shipped 0.7 x 1.05 = 0.735 sits 0.8% off the mean.

`.regular` is a **72% veil** — the material genuinely is milky over colourful content.
The kit's measured `bg.a = 0.7` is correct, and web reproductions that look "glassier"
are reproducing `.clear`, a different variant.

## Which alpha to ship

Solving on sRGB codes gives 0.718; solving in linear light gives 0.49. **Ship 0.718.**
CSS composites `background-color` over the backdrop in gamma-encoded sRGB, so that is
the figure which reproduces the native appearance: `rgba(255,255,255,0.718)` over black
yields 183 against the 178 observed, where 0.49 would yield 125. The linear-light
number describes the native material's internal behaviour and is not a CSS value.

## Saturation stays an approximation

Fitting `O = a·T + (1−a)·saturate(B, s)` per band gives s ≈ 0.8 (grey), 1.0 (red),
1.9 (cyan), 2.4 (magenta). A single multiplier cannot express that, so the material is
applying chroma-dependent vibrancy rather than a flat `saturate()`. The shipped
`backdropSaturate: 1.8` approximates the saturated end, where the effect is visible.
Treat it as the least certain number in the file.

## Caveats

- Simulator, not device. Blur may be a CPU approximation and could differ on GPU.
- Screenshot colour space: the black and white primaries carry no gamut error, so the
  alpha and σ figures are safe. The saturation fit is not ICC-converted and should be
  treated as indicative only.
- `prefers-reduced-transparency` pins the transparency variable to 0, which must stay
  opaque. Any recalibration of the opacity curve has to preserve that.
