import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";

/**
 * The one place the site's domain is set. To move to a custom domain, change this value
 * or set VITE_SITE_URL in the environment at build time (no trailing slash).
 */
const DEFAULT_SITE_URL = "https://ai-implementation-landing-page.ai-implementation-alsh.workers.dev";

const BRAND = "AI2Business";

/** Files whose content depends on the domain. They are generated at build time (and served in dev). */
function siteFiles(siteUrl: string): Record<string, string> {
  const ard = {
    specVersion: "1.0",
    entries: [
      {
        identifier: "urn:air:ai2business:website:home-he",
        displayName: `${BRAND} website (Hebrew)`,
        type: "text/html",
        url: `${siteUrl}/`,
        representativeQueries: [
          "יישום AI לעסקים קטנים ובינוניים",
          "אוטומציה של תהליכים עסקיים עם AI",
          "ייעוץ והטמעת בינה מלאכותית לעסקים",
        ],
      },
      {
        identifier: "urn:air:ai2business:website:home-en",
        displayName: `${BRAND} website (English)`,
        type: "text/html",
        url: `${siteUrl}/en`,
        representativeQueries: [
          "AI implementation for small businesses",
          "AI and workflow automation services",
          "AI consulting for business processes",
        ],
      },
    ],
  };

  return {
    "robots.txt": `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
    "sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
  <url>
    <loc>${siteUrl}/</loc>
    <xhtml:link rel="alternate" hreflang="he" href="${siteUrl}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/" />
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${siteUrl}/en</loc>
    <xhtml:link rel="alternate" hreflang="he" href="${siteUrl}/" />
    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/" />
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
`,
    "llms.txt": `# ${BRAND}

> ${BRAND} designs, builds and implements practical AI and automation solutions for small and mid-sized businesses, without needing an in-house technical team. The site is available in Hebrew (default) and English.

## Pages

- [Home (Hebrew)](${siteUrl}/): services, about, pricing and FAQ.
- [Home (English)](${siteUrl}/en): English version of the site.
- [Contact form](${siteUrl}/#contact): how to request an intro call.

## Services

- AI consulting and solution scoping
- AI implementation in existing business tools
- Custom software development and integrations
- Workflow automation
`,
    ".well-known/ard.json": `${JSON.stringify(ard, null, 2)}\n`,
  };
}

function siteUrlPlugin(siteUrl: string): Plugin {
  const files = siteFiles(siteUrl);
  return {
    name: "site-url",
    transformIndexHtml(html) {
      return html.replaceAll("__SITE_URL__", siteUrl);
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(files)) {
        this.emitFile({ type: "asset", fileName, source });
      }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const key = (req.url ?? "/").split("?")[0].slice(1);
        if (!(key in files)) return next();
        res.setHeader(
          "Content-Type",
          key.endsWith(".xml") ? "application/xml" : key.endsWith(".json") ? "application/json" : "text/plain; charset=utf-8",
        );
        res.end(files[key]);
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const siteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");

  return {
    plugins: [react(), tailwindcss(), siteUrlPlugin(siteUrl)],
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
