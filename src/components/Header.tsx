import { useEffect, useState, type MouseEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { navLinks } from "@/data/astropalm";
import { cn } from "@/lib/utils";

const homeSectionIds = ["top", "features", "how-it-works", "faq", "get-report"] as const;

const isRouteLink = (href: string) => href.startsWith("/") && !href.includes("#");

export const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("/#top");
  const onHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      if (location.pathname === "/pricing") {
        setActiveHref("/pricing");
        return;
      }

      if (location.pathname !== "/") return;

      const marker = window.scrollY + window.innerHeight * 0.28;
      let current = "/#top";

      const sections = homeSectionIds
        .map((id) => {
          const el = document.getElementById(id);
          return el ? { id, top: el.offsetTop } : null;
        })
        .filter((section): section is { id: (typeof homeSectionIds)[number]; top: number } => Boolean(section))
        .sort((a, b) => a.top - b.top);

      for (const section of sections) {
        if (section.top <= marker) {
          current = section.id === "top" ? "/#top" : `/#${section.id}`;
        }
      }

      setActiveHref(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [mobileMenuOpen]);

  const handleMobileNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);

    const go = () => {
      if (isRouteLink(href)) {
        navigate(href);
        return;
      }

      const [path, hash = ""] = href.split("#");
      const targetPath = path || "/";
      const hashTarget = hash ? `#${hash}` : "";

      if (location.pathname !== targetPath) {
        navigate(`${targetPath}${hashTarget}`);
        return;
      }

      if (hash) {
        document.getElementById(hash)?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "start",
        });
        window.history.pushState(null, "", `${targetPath}${hashTarget}`);
        return;
      }

      navigate(targetPath);
    };

    window.setTimeout(go, 350);
  };

  const linkIsActive = (href: string) => {
    if (href === "/pricing") return location.pathname === "/pricing";
    if (href === "/#top") return onHome && (activeHref === "/#top" || activeHref === "/");
    return onHome && activeHref === href;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "text-ink transition-all duration-300",
          scrolled
            ? "border-b border-gold/25 bg-ivory/90 shadow-celestial backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <nav className="container-full grid h-[72px] grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]" aria-label="Main navigation">
          <Link to="/" className="group flex w-fit items-center gap-3 justify-self-start" aria-label="AstroPalm home">
            <BrandMark className="h-8 w-8 text-gold transition-transform duration-500 group-hover:rotate-6" />
            <span className="text-lg font-semibold lowercase tracking-tight sm:text-xl">astropalm</span>
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            <Link
              to="/"
              className={cn(
                "rounded-full px-4 py-2 text-[12px] font-medium text-ink/65 transition-colors hover:text-ink",
                linkIsActive("/#top") && "bg-gold/20 text-ink",
              )}
            >
              Home
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "rounded-full px-4 py-2 text-[12px] font-medium text-ink/65 transition-colors hover:text-ink",
                  linkIsActive(link.href) && "bg-gold/20 text-ink",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-end gap-3">
            <Link
              to="/#get-report"
              className="hidden rounded-full bg-gold px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-ivory sm:inline-flex"
            >
              Get My Report
            </Link>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-gold hover:text-primary lg:hidden"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-[55] bg-ink/25 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 right-0 z-[60] flex w-[86%] max-w-sm flex-col overflow-y-auto rounded-l-3xl border-l border-gold/25 bg-ivory px-7 pb-9 pt-6 text-ink shadow-celestial lg:hidden"
            >
              <div className="flex items-center justify-between">
                <Link
                  to="/"
                  onClick={(event) => handleMobileNavigation(event, "/")}
                  className="flex items-center gap-3"
                  aria-label="AstroPalm home"
                >
                  <BrandMark className="h-8 w-8 text-gold" />
                  <span className="text-xl font-semibold lowercase leading-none">astropalm</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-gold hover:text-primary"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-9 flex flex-col">
                <motion.a
                  href="/"
                  initial={{ opacity: 0, x: 26 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  onClick={(event) => handleMobileNavigation(event, "/")}
                  className="border-b border-ink/10 py-4 text-2xl text-ink transition-colors hover:text-primary"
                >
                  Home
                </motion.a>
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: 26 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + index * 0.05 }}
                    onClick={(event) => handleMobileNavigation(event, link.href)}
                    className="border-b border-ink/10 py-4 text-2xl text-ink transition-colors hover:text-primary"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <a
                  href="/#get-report"
                  onClick={(event) => handleMobileNavigation(event, "/#get-report")}
                  className="mt-7 flex items-center justify-center rounded-full bg-gold px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-ink transition-colors hover:bg-ink hover:text-ivory"
                >
                  Get My Report
                </a>
                <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-ink/45">
                  Ancient Vedic Hastarekha Shastra
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
