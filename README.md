# jesko-react-library

A modern, TypeScript-based React component library by Jesko. It offers reusable, responsive components like headers, nav bars, and layout utilities with full mobile support. Designed for fast development of customizable, production-ready UI applications.

## Getting Started

This repo uses yarn 4 as a package manager. Start by running:

```
yarn && yarn install
```

### Building and testing the package

Run `yarn build` to generate JavaScript and TypeScript declarations in `dist`.
The package is ESM-only and supports standard `import` syntax in Node and
frontend bundlers. Its public exports are `ThemeWrapper`,
`JeskoComp` (Container, Row, Column, Header, Paragraph), and `JeskoThemes`.

Run `yarn test` to build and check package loading and themed rendering.
Packing the package automatically runs the build. The version is currently
`0.0.0`; set the intended release version before publishing.

### Running storybook

Storybook is used to visually see rendered components. These components are used with files that are listed with the `stories.tsx` exentsion. Run storybook with the following command

```
yarn storybook
```

Storybook should build automatically, if any prolblems persist, run the following command to clear the cache:

```
yarn storybook:clean
```
