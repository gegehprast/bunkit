# Third-Party Licenses

BunKit is released under the [MIT License](LICENSE). It depends on the third-party packages below, which keep their own licenses.

This repository contains no third-party package code. Packages are downloaded by `bun install`, and Swagger UI is loaded from a CDN at runtime.

Licenses are those declared by each package, last reviewed on 2026-12-27.

## Direct dependencies

| Package | License | Used by |
|---|---|---|
| [drizzle-orm](https://www.npmjs.com/package/drizzle-orm) | Apache-2.0 | backend |
| [jose](https://www.npmjs.com/package/jose) | MIT | backend |
| [postgres](https://www.npmjs.com/package/postgres) | Unlicense | backend |
| [zod](https://www.npmjs.com/package/zod) | MIT | backend, `@bunkit/server` |
| [zod-openapi](https://www.npmjs.com/package/zod-openapi) | MIT | backend, `@bunkit/server` |
| [openapi-fetch](https://www.npmjs.com/package/openapi-fetch) | MIT | frontend |
| [react](https://www.npmjs.com/package/react) | MIT | frontend |
| [react-dom](https://www.npmjs.com/package/react-dom) | MIT | frontend |
| [tailwindcss](https://www.npmjs.com/package/tailwindcss) | MIT | frontend |
| [@tailwindcss/vite](https://www.npmjs.com/package/@tailwindcss/vite) | MIT | frontend |

## Development dependencies

| Package | License |
|---|---|
| [@biomejs/biome](https://www.npmjs.com/package/@biomejs/biome) | MIT OR Apache-2.0 |
| [@types/bun](https://www.npmjs.com/package/@types/bun) | MIT |
| [@types/node](https://www.npmjs.com/package/@types/node) | MIT |
| [@types/react](https://www.npmjs.com/package/@types/react) | MIT |
| [@types/react-dom](https://www.npmjs.com/package/@types/react-dom) | MIT |
| [@vitejs/plugin-react](https://www.npmjs.com/package/@vitejs/plugin-react) | MIT |
| [concurrently](https://www.npmjs.com/package/concurrently) | MIT |
| [drizzle-kit](https://www.npmjs.com/package/drizzle-kit) | MIT |
| [globals](https://www.npmjs.com/package/globals) | MIT |
| [rolldown-vite](https://www.npmjs.com/package/rolldown-vite) (installed as `vite`) | MIT |
| [typescript](https://www.npmjs.com/package/typescript) | Apache-2.0 |

## Loaded from a CDN

| Package | License | Used by |
|---|---|---|
| [swagger-ui-dist](https://www.npmjs.com/package/swagger-ui-dist) | Apache-2.0 | backend API docs page |

## Indirect dependencies

Most indirect dependencies use MIT, ISC, BSD-3-Clause, 0BSD or Apache-2.0. Two use other licenses:

| Package | License | Notes |
|---|---|---|
| [lightningcss](https://www.npmjs.com/package/lightningcss) | MPL-2.0 | Build tool, used unmodified |
| [caniuse-lite](https://www.npmjs.com/package/caniuse-lite) | CC-BY-4.0 | Browser support data from [caniuse.com](https://caniuse.com), used at build time |

## If you distribute a build

If you distribute something built from this template, such as a Docker image or a compiled frontend, you are also distributing third-party code. Include the license notices of the packages it contains, and check the licenses of any Docker base images.
