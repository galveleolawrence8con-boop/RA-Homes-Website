# RA Home Accent and Upholstery

The customer website for RA Home Accent and Upholstery Inc. showcases upholstery, furniture restoration, custom fabrication and textiles. Customers can browse services and project types, open a quotation dialog with a draft specific to what they viewed, and contact RA Home through Facebook. The Contact page includes the workshop address, hours and directions.

## Run locally

Use Node.js 22 LTS and npm. Check both are available:

```sh
node --version
npm --version
```

Open the project folder in your terminal. If you are in its parent directory, run:

```sh
cd "RA Homes"
```

Install the locked dependencies on a fresh checkout or after the lockfile changes:

```sh
npm ci
```

Start the site:

```sh
npm run dev
```

Open <http://127.0.0.1:5173>. The command starts Vite on port 5173 and Express on port 3000. Vite forwards `/api` requests to Express. Press **Ctrl+C** in the same terminal to stop both processes. For everyday development, run `npm run dev` from the project folder.

## Project structure

| Path | What it contains |
| --- | --- |
| `client/src/` | TypeScript pages, components, routing and Tailwind styles |
| `client/public/` | Client photography, brand assets and fonts |
| `server/` | Express inquiry API with rate limiting and optional private storage |
| `shared/` | Inquiry validation used by the API |
| `docs/` | Local configuration, design notes and launch requirements |

The public quotation dialog creates an optional message customers can copy before opening Facebook. The retained API can be configured separately for local testing. [Local API configuration](docs/running-commands.md)

## Type-check and build

```sh
npx tsc --noEmit
npx vite build
```

The production frontend is written to `client/dist/`. See [launch requirements](docs/launch-requirements.md) for hosting and sitemap configuration.
