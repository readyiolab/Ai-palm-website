import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppProviders, AppRoutes } from "./App";
import { seoPages } from "./data/astropalm";
import { headHtml, siteUrl } from "./lib/seo";

export const routes = Object.values(seoPages).map((entry) => entry.path);
export { siteUrl };

export const render = (url: string) => {
  const html = renderToString(
    <StrictMode>
      <AppProviders>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </AppProviders>
    </StrictMode>,
  );
  return { html, head: headHtml(url) };
};

export const renderHead = (url: string) => headHtml(url);
