# iOS 27 Design Guide for Flutter

Complete iOS 27 design system implementation for Flutter 3.x with null safety.

Extracted from the iOS & iPadOS 27 [Figma Community Kit](https://www.figma.com/community/file/1527721578857867021).

---

## Files

| File | Description |
|------|-------------|
| `ios27_colors.dart` | ~50 color tokens: system, labels, backgrounds, fills, grays, separators, vibrant, liquid glass |
| `ios27_typography.dart` | 11 text styles with Regular/Emphasized/Italic/Loose variants |
| `ios27_theme.dart` | ThemeData (light/dark) + CupertinoThemeData (light/dark) |
| `ios27_materials.dart` | LiquidGlass, BackgroundMaterial, ScrollEdgeEffect widgets |
| `components.md` | Component mapping with Flutter code examples |

---

## Setup

### Option A: Copy files into your project

```
lib/
  theme/
    ios27/
      ios27_colors.dart
      ios27_typography.dart
      ios27_theme.dart
      ios27_materials.dart
```

No additional dependencies required. All implementations use `dart:ui` and `package:flutter/material.dart`.

### Option B: Single barrel export

Create `lib/theme/ios27/ios27.dart`:

```dart
export 'ios27_colors.dart';
export 'ios27_typography.dart';
export 'ios27_theme.dart';
export 'ios27_materials.dart';
```

Then import with:

```dart
import 'package:your_app/theme/ios27/ios27.dart';
```

---

## Usage with MaterialApp

```dart
import 'package:your_app/theme/ios27/ios27.dart';

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'My iOS 27 App',
      theme: IOS27Theme.light(),
      darkTheme: IOS27Theme.dark(),
      themeMode: ThemeMode.system,
      home: const HomeScreen(),
    );
  }
}
```

---

## Usage with CupertinoApp

For a fully native iOS look, use `CupertinoApp` with the Cupertino theme:

```dart
import 'package:your_app/theme/ios27/ios27.dart';

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    final brightness = MediaQuery.platformBrightnessOf(context);
    final theme = brightness == Brightness.dark
        ? IOS27Theme.cupertinoDark()
        : IOS27Theme.cupertinoLight();

    return CupertinoApp(
      title: 'My iOS 27 App',
      theme: theme,
      home: const HomeScreen(),
    );
  }
}
```

---

## Using Colors Directly

```dart
import 'package:your_app/theme/ios27/ios27_colors.dart';

// Static access
Container(color: IOS27Colors.blue)
Text('Hello', style: TextStyle(color: IOS27Colors.labelSecondary))

// Brightness-aware access
final label = IOS27Colors.label(Theme.of(context).brightness, level: 1);
final bg = IOS27Colors.background(Theme.of(context).brightness, grouped: true);
```

---

## Using Typography Directly

```dart
import 'package:your_app/theme/ios27/ios27_typography.dart';

// Standard text styles
Text('Large Title', style: IOS27Typography.largeTitle)
Text('Bold Body', style: IOS27Typography.bodyEmphasized)
Text('Footnote', style: IOS27Typography.footnote)

// Loose leading for multiline
Text(
  'This is a longer paragraph that wraps to multiple lines.',
  style: IOS27Typography.bodyLoose,
)

// With color override
Text(
  'Secondary text',
  style: IOS27Typography.subheadline.copyWith(
    color: IOS27Colors.labelSecondary,
  ),
)
```

---

## Using Liquid Glass

```dart
import 'package:your_app/theme/ios27/ios27_materials.dart';

// Floating toolbar
LiquidGlass(
  size: LiquidGlassSize.large,
  child: Row(
    children: [
      Icon(CupertinoIcons.back),
      Expanded(child: Center(child: Text('Title'))),
      Icon(CupertinoIcons.share),
    ],
  ),
)

// Pre-built navigation bar
LiquidGlassNavBar(
  leading: BackButton(),
  title: Text('Settings'),
  trailing: Icon(CupertinoIcons.ellipsis),
)

// Tab bar item with glass effect
LiquidGlassTabItem(
  icon: CupertinoIcons.house_fill,
  label: 'Home',
  isSelected: true,
  onTap: () {},
)
```

---

## Using Background Materials

```dart
import 'package:your_app/theme/ios27/ios27_materials.dart';

// Blurred overlay
BackgroundMaterial(
  variant: BackgroundMaterialVariant.regular,
  child: Container(
    height: 44,
    alignment: Alignment.center,
    child: Text('Navigation Bar'),
  ),
)

// Chrome (heaviest blur)
BackgroundMaterial(
  variant: BackgroundMaterialVariant.chrome,
  borderRadius: BorderRadius.circular(14),
  child: content,
)
```

---

## Using Scroll Edge Effects

```dart
import 'package:your_app/theme/ios27/ios27_materials.dart';

ScrollEdgeEffect(
  edges: {ScrollEdge.top, ScrollEdge.bottom},
  mode: ScrollEdgeMode.soft,
  extent: 40,
  child: ListView.builder(
    itemCount: 100,
    itemBuilder: (context, index) => ListTile(title: Text('Item $index')),
  ),
)
```

---

## Font Note

The typography tokens use `fontFamily: null`, which lets Flutter resolve to the platform default font. On iOS this is SF Pro, on Android it is Roboto.

If you need SF Pro on all platforms (not recommended for Android), install the font manually and set:

```dart
// In ios27_typography.dart, change:
static const String? fontFamily = 'SF Pro';
```

And add to `pubspec.yaml`:

```yaml
flutter:
  fonts:
    - family: SF Pro
      fonts:
        - asset: assets/fonts/SF-Pro-Text-Regular.otf
        - asset: assets/fonts/SF-Pro-Text-Bold.otf
          weight: 700
        # ... other weights
```

---

## Requirements

- Flutter 3.x
- Dart 3.x (null safety)
- No additional packages required
