# RA Home Accent and Upholstery

The RA Home website presents upholstery, furniture restoration and textile services. The TypeScript frontend uses Vite and Tailwind CSS. Public quote requests start on Facebook. Express still provides the existing inquiry API for any retained integrations.

## Run locally

Use Node.js 22 LTS and npm. From this folder, run:

```sh
npm install
npm run dev
```

Open <http://127.0.0.1:5173>. Vite serves the website on port 5173 and proxies `/api` requests to the Express server on port 3000. Stop both processes with Ctrl+C.

The navigation and service, catalog and project cards open the quotation dialog. It prepares an optional message for customers to copy into Facebook Messenger. See [running commands](docs/running-commands.md) for local configuration and [launch requirements](docs/launch-requirements.md) for client approvals and hosting checks.
