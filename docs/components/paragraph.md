# Paragraph

[Documentation contents](../README.md)

`JeskoComp.Paragraph` renders a `p` element using the theme's body text styles.
A [theme wrapper](../theming.md) is required.

## Example

```tsx
import { JeskoComp, JeskoThemes, ThemeWrapper } from 'jesko-react-library'

const { Paragraph } = JeskoComp

export default function Introduction() {
  return (
    <ThemeWrapper theme={JeskoThemes.baseTheme}>
      <Paragraph
        fontSize="18px"
        fontFamily="system-ui, sans-serif"
        textAlign="left"
        color="#334155"
        responsive={{ small: { color: '#111' } }}
      >
        Keep your team informed with a shared project overview.
      </Paragraph>
    </ThemeWrapper>
  )
}
```

## Props

All props except `children` are optional. `CSSProperties` below is React's type.

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | Required |
| `textAlign` | `CSSProperties['textAlign']` | Unset |
| `color` | `CSSProperties['color']` | `theme.colors.paragraph` |
| `fontFamily` | `CSSProperties['fontFamily']` | `theme.fonts.paragraph` |
| `fontSize` | `CSSProperties['fontSize']` | `theme.fontSizes.paragraph` |
| `responsive` | Breakpoint style object | Unset |

The component sets `margin: 0`; use a surrounding [Container](container.md) for
spacing. Typography overrides are inline styles. Use `textAlign="center"` to
center text. There are no `center`, `as`, or `lineHeight` props.

See [responsive styles](../responsive-styles.md) for breakpoint behavior.
