# Getting started

[Documentation contents](README.md)

## Install the current development build

These docs cover the repository's `0.0.0` version and do not assume a published
npm release. From a checkout configured with the
[required Corepack setup](../README.md#getting-started), run:

```bash
pnpm install
pnpm pack
```

This builds the library and creates `jesko-react-library-0.0.0.tgz`. In your React
application, install that tarball using its actual path:

```bash
pnpm add /path/to/jesko-react-library/jesko-react-library-0.0.0.tgz
```

The current package declares React and React DOM `^18.3.1`, and styled-components
`^6.1.13` as dependencies. Use a React 18 application for these examples. Your
application provides its own React entry point and JSX/TypeScript configuration.
No separate library CSS file needs to be imported.

## Build a page

Import the package using ESM syntax and wrap content in `ThemeWrapper`. `Header`
and `Paragraph` read theme values during rendering, so they need a complete theme
above them, even when you provide individual color or font props.

```tsx
import { JeskoComp, JeskoThemes, ThemeWrapper } from 'jesko-react-library'

const { Container, Row, Column, Header, Paragraph } = JeskoComp

export default function App() {
  return (
    <ThemeWrapper theme={JeskoThemes.baseTheme}>
      <Container padding="24px" backgroundColor="#f5f5f5">
        <Header as="h1" fontSize="32px">Project dashboard</Header>
        <Paragraph>Welcome to your workspace.</Paragraph>
        <Row>
          <Column width="50%">
            <Container padding="16px">
              <Header as="h2" fontSize="24px">Projects</Header>
              <Paragraph>Three projects are active.</Paragraph>
            </Container>
          </Column>
          <Column width="50%">
            <Container padding="16px">
              <Header as="h2" fontSize="24px">Team</Header>
              <Paragraph>Five people are collaborating.</Paragraph>
            </Container>
          </Column>
        </Row>
      </Container>
    </ThemeWrapper>
  )
}
```

`Container` is a vertical flex layout by default. `Row` places its children in a
wrapping horizontal flex layout. `Column` grows to share available space unless
you give it a fixed flex basis using `width`. The two `50%` columns above remain
side by side at narrow widths; they do not automatically become full-width.

## Props and TypeScript

All five components require `children`. Their supported props are documented on
the component pages. The components currently do not forward arbitrary DOM props,
including `className`, `style`, `id`, event handlers, or `aria-*` attributes.
Use a native wrapper when you need those attributes; for example, put a layout
inside a `<section aria-label="Projects">`.

Prop interfaces are included in the generated declarations but are not exported
as named types. Derive a component's props with React's utility type:

```tsx
import type { ComponentProps } from 'react'
import { JeskoComp } from 'jesko-react-library'

type ContainerProps = ComponentProps<typeof JeskoComp.Container>

export const cardProps: Omit<ContainerProps, 'children'> = {
  padding: '24px',
  border: '1px solid #ddd',
  borderRadius: '8px',
}
```

See [theming](theming.md) for custom colors and fonts, and
[responsive styles](responsive-styles.md) for viewport-specific overrides.
