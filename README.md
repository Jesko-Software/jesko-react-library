# jesko-react-library

A modern, TypeScript-based React component library by Jesko. It offers reusable, responsive components like headers, nav bars, and layout utilities with full mobile support. Designed for fast development of customizable, production-ready UI applications.

## Using the library

See the [developer documentation](docs/README.md) for installation, a complete
layout example, theming, responsive styles, and a props reference with examples
for each component. The setup below is for contributors working on this repository.

## Getting Started

Corepack is required to manage this repository's pnpm version. Use Node.js
24.16.0 and Corepack 0.37.0 (the verified setup), or compatible newer versions.
Corepack selects pnpm 12.29.0 from the `packageManager` field in `package.json`.

If you use nvm, install and select Node before setting up Corepack:

```bash
nvm install 24.16.0
nvm use 24.16.0
```

Install or update Corepack, enable its pnpm command, and install dependencies:

```bash
npm install --global corepack@0.37.0
corepack enable pnpm
pnpm --version # Expected: 12.29.0
pnpm install
```

The npm command above only bootstraps Corepack. Use Corepack-managed pnpm for
all project dependency and script commands. Older bundled Corepack versions
may fail package-manager signature verification; update Corepack using the
command above if that happens.

Commit dependency changes together with `pnpm-lock.yaml`. For CI or a
reproducible install, run `pnpm install --frozen-lockfile` after enabling
Corepack. Use `pnpm add <package>` or `pnpm add -D <package>` to add dependencies.

### Building and testing the package

Run `pnpm build` to generate JavaScript and TypeScript declarations in `dist`.
The package is ESM-only and supports standard `import` syntax in Node and
frontend bundlers. Its public exports are `ThemeWrapper`,
`JeskoComp` (Container, Row, Column, Header, Paragraph), and `JeskoThemes`.

Run `pnpm test` to build and check package loading and themed rendering.
Run `pnpm pack` to create a package tarball; this automatically runs the build.
The version is currently
`0.0.0`; set the intended release version before publishing.

### Running Storybook

Storybook displays the components defined in `*.stories.tsx` files. Start the
development server with:

```bash
pnpm storybook
```

Run `pnpm build-storybook` to create a static build in `storybook-static`.
If the development server has stale cache issues, clear the cache and restart it:

```bash
pnpm storybook:clean
pnpm storybook
```
