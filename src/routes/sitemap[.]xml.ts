import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "";

interface SitemapEntry {
  path: string;
  changefreq?: string;
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/world", changefreq: "daily", priority: "0.9" },
          { path: "/geopolitics", changefreq: "weekly", priority: "0.9" },
          { path: "/history", changefreq: "weekly", priority: "0.8" },
          { path: "/politics-ideas", changefreq: "weekly", priority: "0.8" },
          { path: "/countries", changefreq: "monthly", priority: "0.7" },
          { path: "/resources", changefreq: "monthly", priority: "0.6" },
          { path: "/about", changefreq: "monthly", priority: "0.8" },
          { path: "/analysis", changefreq: "daily", priority: "0.9" },
          { path: "/videos", changefreq: "weekly", priority: "0.9" },

          { path: "/global-developments", changefreq: "weekly", priority: "0.6" },
          { path: "/topics", changefreq: "monthly", priority: "0.7" },
          { path: "/contact", changefreq: "monthly", priority: "0.6" },
          { path: "/privacy", changefreq: "monthly", priority: "0.3" },
          { path: "/disclaimer", changefreq: "monthly", priority: "0.3" },

        ];
        const urls = entries
          .map(
            (e) =>
              `  <url><loc>${BASE_URL}${e.path}</loc><changefreq>${e.changefreq}</changefreq><priority>${e.priority}</priority></url>`,
          )
          .join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});