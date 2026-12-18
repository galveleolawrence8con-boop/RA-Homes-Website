# RA Home Accent and Upholstery

The RA Home website presents upholstery, furniture restoration and textile services. The TypeScript frontend uses Vite and Tailwind CSS. Express handles quotation inquiries.

## Run locally

Use Node.js 22 LTS and npm. From this folder, run:

```sh
npm install
npm run dev
```

Open <http://127.0.0.1:5173>. Vite serves the website on port 5173 and proxies `/api` requests to the Express server on port 3000. Stop both processes with Ctrl+C.

The quote page offers Facebook contact until inquiry storage is configured. See [running commands](docs/running-commands.md) for local configuration and [launch requirements](docs/launch-requirements.md) for client approvals and hosting checks.
