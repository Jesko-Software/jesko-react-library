# Row

[Documentation contents](../README.md)

`JeskoComp.Row` renders a full-width flex `div` with wrapping enabled and zero
gap. Use [Column](column.md) children to divide the horizontal space.

## Example

```tsx
import { JeskoComp, JeskoThemes, ThemeWrapper } from 'jesko-react-library'

const { Row, Column, Container, Paragraph } = JeskoComp

export default function SummaryRow() {
  return (
    <ThemeWrapper theme={JeskoThemes.baseTheme}>
      <Row>
        <Column>
          <Container padding="12px">
            <Paragraph>First summary</Paragraph>
          </Container>
        </Column>
        <Column>
          <Container padding="12px">
            <Paragraph>Second summary</Paragraph>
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

The row uses `display: flex`, `flex-wrap: wrap`, `gap: 0px`, and `width: 100%`.
There are no spacing, alignment, or `responsive` props. Use padded containers
inside columns to create gutters. Wrapping happens when the children's widths
require it; it is not tied to the library's viewport breakpoints.
