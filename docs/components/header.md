# Header

[Documentation contents](../README.md)

`JeskoComp.Header` renders a heading, defaulting to `h1`. Use `as` to select the
semantic heading level and `fontSize` to set an explicit visual size.
A [theme wrapper](../theming.md) is required.

## Example

```tsx
import { JeskoComp, JeskoThemes, ThemeWrapper } from 'jesko-react-library'

const { Header } = JeskoComp

export default function SectionHeading() {
  return (
    <ThemeWrapper theme={JeskoThemes.baseTheme}>
      <Header
        as="h2"
        fontSize="28px"
        fontFamily="system-ui, sans-serif"
        textAlign="center"
        color="#173b67"
      >
        Recent projects
      </Header>
    </ThemeWrapper>
  )
}
```

## Props

All props except `children` are optional. `CSSProperties` below is React's type.

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | Required |
| `as` | `'h1'` through `'h6'` | `h1` |
| `textAlign` | `CSSProperties['textAlign']` | Unset |
| `color` | `CSSProperties['color']` | `theme.colors.header` |
| `fontFamily` | `CSSProperties['fontFamily']` | `theme.fonts.header` |
| `fontSize` | `CSSProperties['fontSize']` | `theme.fontSizes[as]` |
| `responsive` | Breakpoint style object | Unset |

The component sets `margin: 0`. Typography overrides are applied as inline styles.
Use `textAlign="center"` for centered text; there is no `center` boolean prop.
The `as` prop changes the heading element and selects its default theme font size.
For example, `as="h2"` uses `theme.fontSizes.h2` (`28px` in the base theme).
An explicit `fontSize` overrides that default without changing the heading level.

See [responsive styles](../responsive-styles.md) for viewport-specific overrides
and the current limitation on multiword CSS property names.
