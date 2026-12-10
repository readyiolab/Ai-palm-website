import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { absoluteUrl, metaTags, seoForPath, structuredData } from "@/lib/seo";

export const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const entry = seoForPath(pathname);
    document.title = entry.title;

    for (const tag of metaTags(entry)) {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${tag.attr}="${tag.key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(tag.attr, tag.key);
        document.head.appendChild(element);
      }
      element.content = tag.content;
    }

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = absoluteUrl(entry.path);

    let script = document.head.querySelector<HTMLScriptElement>("script[data-seo]");
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo", "");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData(entry));
  }, [pathname]);

  return null;
};
