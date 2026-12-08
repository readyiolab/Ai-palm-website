import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const scrollToHash = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
          return true;
        }
        return false;
      };

      if (scrollToHash()) return;

      const frame = window.requestAnimationFrame(() => {
        if (!scrollToHash()) {
          window.setTimeout(scrollToHash, 120);
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};
