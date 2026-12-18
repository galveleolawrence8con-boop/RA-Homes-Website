# RA Home local website

This project converts the customer-facing RA Home showroom from the supplied mockup into a small TypeScript, Vite, Tailwind CSS and Express site. It includes Home, About us, Services, Catalog, Project Gallery, FAQs, Contact and quotation pages.

## Run locally

Use Node.js 22 LTS and npm. From this folder, run:

```sh
npm install
npm run dev
```

Open <http://127.0.0.1:5173>. Vite serves the website on port 5173 and proxies `/api` requests to the Express server on port 3000. Stop both processes with Ctrl+C.

Quotation inquiries are saved to the ignored local file `data/inquiries.jsonl`. The server returns a reference number after the record is appended. Nothing is emailed or sent to RA Home. Reference photo names are stored; the photo files are not uploaded. Facebook messages stay on Facebook and do not create local inquiry records.
