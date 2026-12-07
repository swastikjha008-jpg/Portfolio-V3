# Swastik Jha Portfolio

A static React and Vite portfolio. Use Node.js 24 and pnpm 10.34.9 to build it.

## Build from source

```sh
pnpm install --frozen-lockfile
pnpm build
```

## Deploy

The included `dist/` directory is ready to publish to a static host at the site root. For a host that builds from source, use this folder as the project root, run `pnpm build`, and publish `dist/`.

Use `pnpm dev` to work on the source locally or `pnpm preview` to serve the production build. The site does not require environment variables or a backend.,
