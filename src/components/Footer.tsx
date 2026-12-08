import { useState } from "react";
import { Link } from "react-router-dom";
import { BrandMark } from "@/components/BrandMark";
import { navLinks, offer } from "@/data/astropalm";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type Policy = "privacy" | "terms" | "refund" | null;

const policies = {
  privacy: {
    title: "Privacy Policy",
    description: "Your birth details, personal questions, and palm photos are used only to prepare your Destiny Blueprint. Palm photos are deleted after your reading is generated. We treat your personal information as private throughout the process.",
  },
  terms: {
    title: "Terms of Service",
    description: "Provide accurate birth details, clear photos of both palms, and up to 10 personal questions so your report can be prepared. Your Destiny Blueprint is a personalized interpretive guide for reflection and life planning.",
  },
  refund: {
    title: "Refund Policy",
    description: `If you are not happy with your reading, contact us within ${offer.refundDays} days and we will refund you in full.`,
  },
} as const;

export const Footer = () => {
  const [policy, setPolicy] = useState<Policy>(null);
  const activePolicy = policy ? policies[policy] : null;

  return (
    <footer className="border-t border-ink/10 bg-ivory text-ink">
      <div className="container-full grid gap-12 py-14 md:grid-cols-[1.5fr_0.7fr_0.7fr_0.8fr] md:py-20">
        <div className="max-w-sm">
          <Link to="/" className="flex items-center gap-3">
            <BrandMark className="h-11 w-11 text-gold" />
            <span className="font-serif text-3xl font-semibold">AstroPalm</span>
          </Link>
          <p className="mt-5 text-sm leading-7 text-ink/55">
            Your Vedic Destiny Blueprint — authentic Hastarekha and chart insights, delivered with clarity for career, relationships, and life direction.
          </p>
          <p className="mt-6 text-[10px] font-medium uppercase tracking-[0.24em] text-primary">
            Ancient Vedic Hastarekha Shastra
          </p>
        </div>

        <div>
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">Product</h2>
          <ul className="mt-5 space-y-3.5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link className="text-sm text-ink/55 transition-colors hover:text-primary" to={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">Explore</h2>
          <ul className="mt-5 space-y-3.5">
            <li><Link className="text-sm text-ink/55 transition-colors hover:text-primary" to="/#about">About Us</Link></li>
            <li><Link className="text-sm text-ink/55 transition-colors hover:text-primary" to="/#blueprint">The Report</Link></li>
            <li><Link className="text-sm text-ink/55 transition-colors hover:text-primary" to="/#testimonials">Testimonials</Link></li>
            <li><Link className="text-sm text-ink/55 transition-colors hover:text-primary" to="/#faq">Contact & Support</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-[10px] font-semibold uppercase tracking-[0.24em] text-primary">Legal</h2>
          <ul className="mt-5 space-y-3.5">
            {(["privacy", "terms", "refund"] as const).map((item) => (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => setPolicy(item)}
                  className="text-left text-sm text-ink/55 transition-colors hover:text-primary"
                >
                  {item === "privacy" ? "Privacy Policy" : item === "terms" ? "Terms of Service" : "Refund Policy"}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-ink/10">
        <div className="container-full flex flex-col gap-2 py-6 text-xs text-ink/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 AstraVeda Palmistry. All rights reserved.</p>
          <p>Private · Vedic · Premium PDF</p>
        </div>
      </div>

      <Dialog open={policy !== null} onOpenChange={(open) => !open && setPolicy(null)}>
        <DialogContent className="rounded-3xl border-gold/25 bg-ivory text-ink sm:max-w-xl">
          <DialogHeader>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-primary">AstroPalm</p>
            <DialogTitle className="font-serif text-3xl font-medium">{activePolicy?.title}</DialogTitle>
            <DialogDescription className="pt-4 text-base leading-7 text-ink/65">
              {activePolicy?.description}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </footer>
  );
};
