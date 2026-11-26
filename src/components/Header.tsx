import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { navLinks, offer } from "@/data/astropalm";
import { cn } from "@/lib/utils";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    window.history.pushState(null, "", href);
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    }, 350);
  };

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-gold px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.18em] text-ink sm:text-[11px]">
        Limited-time offer · Complete Destiny Blueprint at ₹{offer.price}
      </div>
      <div
        className={cn(
          "border-b bg-ink text-ivory transition-all duration-300",
          scrolled ? "border-gold/25 shadow-celestial" : "border-ivory/10",
        )}
      >
        <nav className="container-full flex h-[72px] items-center justify-between" aria-label="Main navigation">
          <a href="#top" className="group flex items-center gap-3" aria-label="AstroPalm home">
            <BrandMark className="h-9 w-9 text-gold transition-transform duration-500 group-hover:rotate-6" />
            <span className="font-serif text-[28px] font-semibold leading-none tracking-tight">AstroPalm</span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link-underline text-[11px] font-medium uppercase tracking-[0.16em] text-ivory/65 transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#get-report"
              className="hidden items-center gap-2 border border-gold/60 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold hover:text-ink sm:flex"
            >
              Get My Report
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory lg:hidden"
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
              className="fixed inset-0 z-[55] bg-ink/70 backdrop-blur-sm lg:hidden"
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
              className="fixed inset-y-0 right-0 z-[60] flex w-[86%] max-w-sm flex-col overflow-y-auto border-l border-gold/25 bg-ink px-7 pb-9 pt-6 text-ivory shadow-celestial lg:hidden"
            >
              <div className="flex items-center justify-between">
                <a
                  href="#top"
                  onClick={(event) => handleMobileNavigation(event, "#top")}
                  className="flex items-center gap-3"
                  aria-label="AstroPalm home"
                >
                  <BrandMark className="h-8 w-8 text-gold" />
                  <span className="font-serif text-2xl font-semibold leading-none">AstroPalm</span>
                </a>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center border border-ivory/20 text-ivory transition-colors hover:border-gold/50 hover:text-gold"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-9 flex flex-col">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: 26 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    onClick={(event) => handleMobileNavigation(event, link.href)}
                    className="border-b border-ivory/10 py-4 font-serif text-2xl text-ivory transition-colors hover:text-gold"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <a
                  href="#get-report"
                  onClick={(event) => handleMobileNavigation(event, "#get-report")}
                  className="mt-7 flex items-center justify-center gap-2 bg-gold px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-ink"
                >
                  Get My Report <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-ivory/45">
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
