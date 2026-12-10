import { seoByPath, seoPages, siteName, type SeoEntry } from "@/data/astropalm";

export const siteUrl = (import.meta.env.VITE_SITE_URL ?? "https://astropalm.app").replace(/\/$/, "");
export const defaultOgImage = "/images/astropalm-hero.webp";

export const seoForPath = (path: string): SeoEntry => {
  const clean = path.length > 1 ? path.replace(/\/$/, "") : path;
  return seoByPath[clean] ?? seoPages.home;
};

export const absoluteUrl = (path: string) => `${siteUrl}${path === "/" ? "/" : path}`;

export const structuredData = (entry: SeoEntry) => {
  const url = absoluteUrl(entry.path);
  const crumbs: { name: string; path: string }[] = [{ name: seoPages.home.breadcrumb, path: "/" }];
  if (entry.path !== "/") crumbs.push({ name: entry.breadcrumb, path: entry.path });

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: entry.title,
      description: entry.description,
      url,
      isPartOf: { "@type": "WebSite", name: siteName, url: absoluteUrl("/") },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path),
      })),
    },
  ];
};

type MetaTag = { attr: "name" | "property"; key: string; content: string };

export const metaTags = (entry: SeoEntry): MetaTag[] => {
  const url = absoluteUrl(entry.path);
  const image = `${siteUrl}${defaultOgImage}`;
  return [
    { attr: "name", key: "description", content: entry.description },
    { attr: "name", key: "keywords", content: entry.keywords },
    { attr: "property", key: "og:type", content: "website" },
    { attr: "property", key: "og:site_name", content: siteName },
    { attr: "property", key: "og:title", content: entry.title },
    { attr: "property", key: "og:description", content: entry.description },
    { attr: "property", key: "og:url", content: url },
    { attr: "property", key: "og:image", content: image },
    { attr: "name", key: "twitter:card", content: "summary_large_image" },
    { attr: "name", key: "twitter:title", content: entry.title },
    { attr: "name", key: "twitter:description", content: entry.description },
    { attr: "name", key: "twitter:image", content: image },
  ];
};

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const headHtml = (path: string) => {
  const entry = seoForPath(path);
  const tags = metaTags(entry)
    .map((tag) => `<meta ${tag.attr}="${tag.key}" content="${escapeHtml(tag.content)}" />`)
    .join("\n    ");
  const json = JSON.stringify(structuredData(entry)).replace(/</g, "\\u003c");

  return [
    `<title>${escapeHtml(entry.title)}</title>`,
    tags,
    `<link rel="canonical" href="${absoluteUrl(entry.path)}" />`,
    `<script type="application/ld+json" data-seo>${json}</script>`,
  ].join("\n    ");
};
