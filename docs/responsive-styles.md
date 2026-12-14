# Responsive styles

[Documentation contents](README.md)

`Container`, `Header`, and `Paragraph` accept a `responsive` prop. `Row` and
`Column` do not. Each key applies styles only within its viewport range; these
are separate ranges, not cumulative minimum-width breakpoints.

| Key | Generated media query |
| --- | --- |
| `small` | `max-width: 576px` |
| `medium` | `min-width: 577px` and `max-width: 768px` |
| `large` | `min-width: 769px` and `max-width: 992px` |
| `xl` | `min-width: 993px` (no upper limit) |

Use the ordinary component props for defaults and override only what changes:

```tsx
import { JeskoComp, JeskoThemes, ThemeWrapper } from 'jesko-react-library'

const { Container, Header, Paragraph } = JeskoComp

export default function ResponsiveCard() {
  return (
    <ThemeWrapper theme={JeskoThemes.baseTheme}>
      <Container
        padding="32px"
        responsive={{
          small: { padding: '12px' },
          medium: { padding: '20px' },
        }}
      >
        <Header responsive={{ small: { color: '#173b67' } }}>
          A little more room
        </Header>
        <Paragraph responsive={{ small: { margin: '8px 0 0' } }}>
          Padding changes with the viewport width.
        </Paragraph>
      </Container>
    </ThemeWrapper>
  )
}
```

## Current property-name limitation

Responsive values are typed as `Partial<CSSStyleDeclaration>`, but the generator
writes property names directly into CSS. It does not convert camelCase to
kebab-case. Single-word properties such as `padding`, `margin`, `color`, `width`,
and `display` work with both the types and the generated CSS.

Multiword properties such as `fontSize` and `backgroundColor` do not produce valid
CSS inside `responsive`. Hyphenated names such as `font-size` are valid CSS but
are not accepted by the current TypeScript shape. For typed examples, use the
supported single-word responsive properties and the ordinary `fontSize` or
`backgroundColor` props for nonresponsive values.

All generated responsive declarations have `!important`. A matching rule can
therefore override a normal inline style supplied by the component's other props.
Omitted ranges retain the ordinary styles; `small` styles do not carry into
`medium`. The exact queries above leave fractional gaps, such as between 576px
and 577px, where neither adjacent range matches.
