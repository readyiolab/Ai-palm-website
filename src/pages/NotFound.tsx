import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Layout } from "@/components/Layout";
import { BrandMark } from "@/components/BrandMark";

const NotFound = () => (
  <Layout>
    <section className="celestial-grid flex min-h-[65vh] items-center bg-ivory py-24 text-center">
      <div className="container-narrow">
        <BrandMark className="mx-auto mb-8 h-16 w-16 text-gold" />
        <p className="font-serif text-8xl leading-none text-gold/45">404</p>
        <h1 className="mt-4 font-serif text-4xl text-ink md:text-5xl">This path is not written in the stars.</h1>
        <p className="mx-auto mt-5 max-w-md leading-7 text-ink/60">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 bg-ink px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-gold hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" /> Return Home
        </Link>
      </div>
    </section>
  </Layout>
);

export default NotFound;
