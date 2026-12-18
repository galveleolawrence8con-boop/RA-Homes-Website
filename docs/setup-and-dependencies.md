# Setup and dependencies

## Environment used

- Node.js v22.20.0 (LTS)
- npm 10.9.3
- TypeScript strict mode

## Setup sequence

1. Initialized the root npm project once with `npm init -y`.
2. Installed `express` as the runtime dependency.
3. Installed the requested development packages with npm.
4. Configured the root package as an ES module project with concurrent Vite and Express development commands.
5. Configured Vite to use `client/` as its root, Tailwind CSS through `@tailwindcss/vite`, and a local `/api` proxy to port 3000.
6. Copied the supplied HTML unchanged to the ignored `references/` folder and extracted its embedded customer-site logo and images to `client/public/images/`.

## Packages

| Package | Installed version | Purpose |
| --- | --- | --- |
| `express` | 5.3.0 | Local inquiry endpoint and JSON request handling |
| `typescript` | 7.1.2 | Strict type checking for browser, shared and server code |
| `vite` | 8.4.4 | Local frontend development server |
| `tailwindcss` | 4.3.5 | Utility CSS framework, loaded from the stylesheet entry |
| `@tailwindcss/vite` | 4.3.5 | Tailwind integration for Vite |
| `tsx` | 4.23.16 | Runs and watches the TypeScript Express server |
| `concurrently` | 10.1.0 | Starts the frontend and server together |
| `@types/node` | 26.6.12 | Node.js type definitions |
| `@types/express` | 5.0.6 | Express type definitions |
| `express-rate-limit` | 8.7.6 | Per-IP limits and retry headers for the inquiry API |

## Project layout

```text
client/       Customer website, public images and TypeScript modules
server/       Express app, inquiry route and local inquiry storage
shared/       Inquiry types, allowed options and validation
data/         Private local NDJSON inquiry file (ignored by Git)
references/   Unchanged source mockup (ignored by Git)
docs/         Setup and running instructions
```

The original customer-site CSS is retained as custom CSS alongside Tailwind. Set `INQUIRY_DATA_DIR` to an existing, absolute path outside the client tree. Express opens the private `inquiries.jsonl` file on startup. `GET /api/inquiries/availability` reports whether storage is configured. `POST /api/inquiries` returns a reference after the validated record is written and synced to disk.

## API limits

| Environment variable | Default |
| --- | --- |
| `API_RATE_LIMIT` | 100 requests per IP |
| `API_RATE_WINDOW_MS` | 60000 |
| `INQUIRY_RATE_LIMIT` | 5 submission attempts per IP |
| `INQUIRY_RATE_WINDOW_MS` | 900000 |

The inquiry limit counts invalid attempts as well as saved inquiries. Tune the quota for shared networks based on actual traffic. Requests over a limit receive a 429 response and a `Retry-After` header.

The local server uses a separate in-memory counter for each limit. Before running multiple backend instances, supply shared stores to `createRateLimits` with distinct key prefixes for the API and inquiry counters. If serving behind a reverse proxy, set `TRUSTED_PROXY_ADDRESSES` to the actual proxy addresses or CIDRs and configure the proxy to overwrite incoming forwarded headers. By default Express uses the connection address.

## Not implemented

- Staff dashboards, user roles, login or authentication
- Database, cloud storage or public inquiry inbox
- Email delivery, notifications or SMTP
- Online payments or quotation checkout
- Uploading or storing photo contents
- Production deployment

The Facebook/Messenger destination in the site is the URL supplied in the request. Facebook blocked automated page inspection during setup, so the destination has not been independently verified.
