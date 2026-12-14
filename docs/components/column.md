# Column

[Documentation contents](../README.md)

`JeskoComp.Column` renders a flex item `div`. Place it inside a [Row](row.md).
Without a width it grows to share available space; with a width it uses that
value as a fixed flex basis.

## Example

```tsx
import { JeskoComp, JeskoThemes, ThemeWrapper } from 'jesko-react-library'

const { Row, Column, Container, Paragraph } = JeskoComp

export default function SidebarLayout() {
  return (
    <ThemeWrapper theme={JeskoThemes.baseTheme}>
      <Row>
        <Column width="30%">
          <Container padding="16px" backgroundColor="#eee">
            <Paragraph>Sidebar</Paragraph>
          </Container>
        </Column>
        <Column width="70%">
          <Container padding="16px">
            <Paragraph>Main content</Paragraph>
          </Container>
        </Column>
      </Row>
    </ThemeWrapper>
  )
}
```

## Props

| Prop | Type | Default |
| --- | --- | --- |
| `children` | `ReactNode` | Required |
| `width` | `string` | Unset; uses `flex: 1` |

Setting `width="30%"` generates `flex: 0 0 30%`. The component also sets
`max-width: 100%` and `box-sizing: border-box`. Width accepts CSS flex-basis values,
such as `240px`, `50%`, or `auto`.

There is no `responsive` prop or automatic mobile stacking. Fixed percentage
columns keep those percentages at narrow widths. Use an application-owned layout
wrapper if you need breakpoint-dependent column widths.
