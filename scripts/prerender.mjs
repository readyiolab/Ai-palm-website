import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, renderHead, routes, siteUrl } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

const template = (await readFile(path.join(distDir, "index.html"), "utf8"))
  .replace(/\s*<title>[\s\S]*?<\/title>/, "")
  .replace(/\s*<meta\s+(?:name|property)="(?:description|keywords|og:[^"]+|twitter:[^"]+)"[^>]*>/g, "")
  .replace(/\s*<link\s+rel="canonical"[^>]*>/g, "");

const today = new Date().toISOString().slice(0, 10);

for (const route of routes) {
  let appHtml = "";
  let head;
  try {
    ({ html: appHtml, head } = render(route));
  } catch (error) {
    console.warn(`[prerender] ${route}: render failed, writing head tags only.`, error?.message ?? error);
    head = renderHead(route);
  }

  const page = template
    .replace("</head>", `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  const outDir = route === "/" ? distDir : path.join(distDir, route.replace(/^\//, ""));
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, "index.html"), page);
  console.log(`[prerender] ${route} -> ${path.relative(root, path.join(outDir, "index.html"))}`);
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(
    (route) =>
      `  <url><loc>${siteUrl}${route}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>${route === "/" ? "1.0" : "0.8"}</priority></url>`,
  ),
  "</urlset>",
  "",
].join("\n");
await writeFile(path.join(distDir, "sitemap.xml"), sitemap);

const robotsPath = path.join(distDir, "robots.txt");
const robots = await readFile(robotsPath, "utf8").catch(() => "User-agent: *\nAllow: /\n");
await writeFile(robotsPath, `${robots.replace(/\n*Sitemap:.*$/m, "").trimEnd()}\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

await rm(ssrDir, { recursive: true, force: true });
console.log(`[prerender] wrote ${routes.length} pages, sitemap.xml and robots.txt for ${siteUrl}`);
