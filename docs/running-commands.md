# Running RA Home locally

## Prerequisites

- Node.js 22 LTS and npm
- A local copy of this project

## Install and run

From the project root, install dependencies and start Vite and Express together:

```sh
npm ci
npm run dev
```

Open <http://127.0.0.1:5173>. The website runs on port 5173 and the inquiry API listens on port 3000. Press Ctrl+C in the terminal to stop both processes.

If Vite reports that another instance is running or a port is already in use, check whether the site is already open at that address. To restart it, stop the previous `npm run dev` session with Ctrl+C before starting a new one.

To test the retained inquiry API with local storage, point Express at a private directory and use synthetic inquiry data. Run from the repository root in PowerShell.

```powershell
New-Item -ItemType Directory -Path data -Force | Out-Null
$env:INQUIRY_DATA_DIR = (Resolve-Path data).Path
npm run dev
```
