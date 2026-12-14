# Using Jesko React Library

Developer documentation for the current `0.0.0` source version. The package is
ESM-only and provides React layout and typography components, with TypeScript
declarations included in the build.

## Table of contents

- [Getting started](getting-started.md): install a local package, imports, and a complete layout
- [Theming](theming.md): `ThemeWrapper`, built-in themes, and custom themes
- [Responsive styles](responsive-styles.md): supported components and breakpoint behavior
- [Container](components/container.md): spacing, surfaces, and vertical layouts
- [Row](components/row.md): wrapping horizontal layouts
- [Column](components/column.md): flexible and fixed-width columns
- [Header](components/header.md): headings from `h1` to `h6`
- [Paragraph](components/paragraph.md): body text

## Public API

```tsx
import { JeskoComp, JeskoThemes, ThemeWrapper } from 'jesko-react-library'

const { Container, Row, Column, Header, Paragraph } = JeskoComp
const { baseTheme, testTheme } = JeskoThemes
```

Components are exported through `JeskoComp`, and themes through `JeskoThemes`.
Individual components are not named exports at the package root.
`ThemeWrapper` is the re-exported styled-components `ThemeProvider`.

Each component page includes a complete example with imports and a theme wrapper.
The examples assume a React application with JSX support.

For contributing, building the library, and running Storybook, see the
[repository setup instructions](../README.md#getting-started). Corepack and pnpm
are required for working on this repository; consuming its built package does
not require Corepack.
