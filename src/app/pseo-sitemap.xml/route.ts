import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { siteMeta } from "@/content/site";

// Prerendered at build time, so every deploy picks up newly published PSEO pages.
export const dynamic = "force-static";

const BASE_URL = siteMeta.url;
const PSEO_DIR = path.join(process.cwd(), "pseo-pages");

interface PseoIndexEntry {
  slug: string;
  publishedAt?: string;
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function readPublishedDates() {
  try {
    const raw = await readFile(path.join(PSEO_DIR, "index.json"), "utf8");
    const entries = JSON.parse(raw) as PseoIndexEntry[];
    return new Map(entries.map((entry) => [entry.slug, entry.publishedAt]));
  } catch {
    return new Map<string, string | undefined>();
  }
}

function isNoindex(html: string) {
  return /<meta[^>]+name=["']robots["'][^>]+content=["'][^"']*noindex/i.test(html);
}

async function getPseoPages() {
  const files = (await readdir(PSEO_DIR)).filter((file) => file.endsWith(".html")).sort();
  const publishedDates = await readPublishedDates();

  const pages: { url: string; lastModified?: string }[] = [];
  for (const file of files) {
    const html = await readFile(path.join(PSEO_DIR, file), "utf8");
    if (isNoindex(html)) continue;

    const slug = file.slice(0, -".html".length);
    const publishedAt = publishedDates.get(slug);
    pages.push({
      url: `${BASE_URL}/pseo-pages/${encodeURIComponent(slug)}.html`,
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
