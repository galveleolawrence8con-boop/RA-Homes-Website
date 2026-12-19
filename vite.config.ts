import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  root: "client",
  plugins: [
    tailwindcss(),
    {
      name: "ra-home-sitemap",
      apply: "build",
      generateBundle() {
        const publicUrl = process.env.RA_HOME_PUBLIC_URL?.trim();
        if (!publicUrl) return;

        const url = URL.parse(publicUrl);
        if (!url || url.protocol !== "https:" || url.username || url.password || url.search || url.hash) {
          this.error("RA_HOME_PUBLIC_URL must be the public HTTPS homepage URL without credentials, a query or a fragment.");
        }
        const location = url.href.replaceAll("&", "&amp;").replaceAll("'", "&apos;");
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: '<?xml version="1.0" encoding="UTF-8"?>\n'
            + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + `  <url><loc>${location}</loc></url>\n`
            + '</urlset>\n',
        });
      },
    },
  ],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    proxy: {
      "/api": "http://127.0.0.1:3000",
    },
  },
});
