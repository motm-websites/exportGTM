import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { siteMeta } from "@/content/site";

// Prerendered at build time, so every deploy picks up newly published PSEO pages.
export const dynamic = "force-static";

const BASE_URL = siteMeta.url;
const PSEO_DIR = path.join(process.cwd(), "src", "app", "pseo");

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

// Only plain static segments map to a real /pseo/<slug> URL; skip private (_x),
// route groups ((x)), dynamic ([x]) and parallel (@x) folders.
function isRoutableSegment(name: string) {
  return /^[a-z0-9][a-z0-9-]*$/i.test(name);
}

// Pages opted out via `metadata.robots` (e.g. "noindex" or { index: false }).
function isNoindex(source: string) {
  return /["']?robots["']?\s*:[\s\S]{0,200}?(noindex|\bindex["']?\s*:\s*false)/i.test(source);
}

// lastmod comes from the Article JSON-LD `datePublished` the PSEO Agent embeds.
function readPublishedAt(source: string) {
  const match = source.match(/datePublished\W+(\d{4}-\d{2}-\d{2}[\dT:.+Z-]*)/);
  return match?.[1];
}

async function readPage(slug: string) {
  for (const file of ["page.tsx", "page.ts", "page.jsx", "page.js", "page.mdx"]) {
    try {
      return await readFile(path.join(PSEO_DIR, slug, file), "utf8");
    } catch {
      // try next extension
    }
  }
  return null;
}

async function getPseoPages() {
  const entries = await readdir(PSEO_DIR, { withFileTypes: true });
  const slugs = entries
    .filter((entry) => entry.isDirectory() && isRoutableSegment(entry.name))
    .map((entry) => entry.name)
    .sort();

  const pages: { url: string; lastModified?: string }[] = [];
  for (const slug of slugs) {
    const source = await readPage(slug);
    if (source === null || isNoindex(source)) continue;

    const publishedAt = readPublishedAt(source);
    pages.push({
      url: `${BASE_URL}/pseo/${encodeURIComponent(slug)}`,
      lastModified: publishedAt && !Number.isNaN(Date.parse(publishedAt)) ? new Date(publishedAt).toISOString() : undefined,
    });
  }
  return pages;
}

export async function GET() {
  const pages = await getPseoPages();

  const urls = pages
    .map(
      (page) =>
        `  <url>\n    <loc>${escapeXml(page.url)}</loc>\n${
          page.lastModified ? `    <lastmod>${page.lastModified}</lastmod>\n` : ""
        }  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
