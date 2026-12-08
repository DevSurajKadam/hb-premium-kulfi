import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * BASE_PATH  – sub-path the site is served from. "/" on Vercel (default) or a
 *              custom domain; "/<repo-name>/" on GitHub Pages.
 * SITE_URL   – full public URL (e.g. https://hb-premium-kulfi.vercel.app/), used
 *              for canonical / Open Graph tags and sitemap.xml. On Vercel it is
 *              filled in automatically from the project's production domain.
 */
const base = process.env.BASE_PATH || '/';
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (!process.env.SITE_URL && vercelUrl) process.env.SITE_URL = `https://${vercelUrl}/`;
const siteUrl = (process.env.SITE_URL || '').replace(/\/?$/, '/');

function seoFiles() {
  return {
    name: 'hb-seo-files',
    transformIndexHtml: {
      order: 'pre',
      // Absolute URLs when SITE_URL is known; otherwise fall back to the base path.
      handler: (html) => html.replaceAll('%SITE_URL%', process.env.SITE_URL ? siteUrl : base),
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /'];
      if (process.env.SITE_URL) {
        robots.push(`Sitemap: ${siteUrl}sitemap.xml`);
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>
</urlset>
`,
        });
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' });
    },
  };
}

export default defineConfig({
  base,
  plugins: [react(), seoFiles()],
});
