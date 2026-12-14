# Theming

[Documentation contents](README.md)

`ThemeWrapper` is styled-components' `ThemeProvider`, exposed from the package
root. Place it above `Header` and `Paragraph`; both read nested theme fields
without fallback values. Layout components do not require theme fields themselves.

## Customize the base theme

Preserve the full theme shape when overriding values:

```tsx
import { JeskoComp, JeskoThemes, ThemeWrapper } from 'jesko-react-library'

const { Header, Paragraph } = JeskoComp
const base = JeskoThemes.baseTheme
const brandTheme = {
  ...base,
  colors: {
    ...base.colors,
    header: '#173b67',
    paragraph: '#334155',
  },
  fonts: {
    ...base.fonts,
    header: 'system-ui, sans-serif',
    paragraph: 'system-ui, sans-serif',
  },
  fontSizes: {
    ...base.fontSizes,
    paragraph: '18px',
  },
}

export default function BrandIntro() {
  return (
    <ThemeWrapper theme={brandTheme}>
      <Header>Built for your team</Header>
      <Paragraph>Colors and fonts come from the shared theme.</Paragraph>
    </ThemeWrapper>
  )
}
```

## Built-in values

`JeskoThemes.baseTheme` and `JeskoThemes.testTheme` currently contain identical
values. Use `baseTheme` as the starting point for an application theme.

| Field | Default |
| --- | --- |
| `colors.header` | `#333` |
| `colors.paragraph` | `#666` |
| `fonts.header` | `Arial, sans-serif` |
| `fonts.paragraph` | `Georgia, serif` |
| `fontSizes.h1` | `32px` |
| `fontSizes.h2` | `28px` |
| `fontSizes.h3` | `24px` |
| `fontSizes.h4` | `20px` |
| `fontSizes.h5` | `16px` |
| `fontSizes.h6` | `14px` |
| `fontSizes.paragraph` | `16px` |

`Header` and `Paragraph` accept `color`, `fontFamily`, and `fontSize` overrides,
which are applied as inline styles. A matching `responsive` rule uses
`!important` and takes precedence over these inline styles. See
[responsive styles](responsive-styles.md).
