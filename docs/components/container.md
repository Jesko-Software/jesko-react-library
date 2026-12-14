# Container

[Documentation contents](../README.md)

`JeskoComp.Container` renders a `div` with `box-sizing: border-box` and a column
flex direction. Use it for vertical stacks, padded content, and card surfaces.

## Example

```tsx
import { JeskoComp, JeskoThemes, ThemeWrapper } from 'jesko-react-library'

const { Container, Header, Paragraph } = JeskoComp

export default function Card() {
  return (
    <ThemeWrapper theme={JeskoThemes.baseTheme}>
      <Container
        width="100%"
        padding="24px"
        backgroundColor="#fff"
        border="1px solid #ddd"
        borderRadius="8px"
        responsive={{ small: { padding: '12px' } }}
      >
        <Header as="h2" fontSize="24px">Your workspace</Header>
        <Paragraph>Everything your team needs in one place.</Paragraph>
      </Container>
    </ThemeWrapper>
  )
}
```

## Props

All props except `children` are optional. String values use CSS syntax.

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | Required |
| `padding` | `string` | `16px` |
| `margin` | `string` | `0` |
| `backgroundColor` | `string` | `inherit` |
| `border` | `string` | `none` |
| `borderRadius` | `string` | `0` |
| `display` | `string` | `flex` |
| `justifyContent` | `string` | Unset |
| `alignItems` | `string` | Unset |
| `height` | `string` | Unset |
| `width` | `string` | `100%` |
| `responsive` | Breakpoint style object | Unset |

With the default column direction, `justifyContent` controls vertical alignment
and `alignItems` controls horizontal alignment. Use `display="block"` for normal
block flow. There are no `gap` or `flexDirection` props; use nested containers
for spacing and [Row](row.md) for a horizontal layout.

See [responsive styles](../responsive-styles.md) for supported breakpoint values.
