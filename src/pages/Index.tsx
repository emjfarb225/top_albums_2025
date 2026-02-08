import { motion } from "framer-motion";
import { Disc3, ExternalLink } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import AlbumForm from "@/components/AlbumForm";
import NavHeader from "@/components/NavHeader";

const Index = () => {
  return (
    <div className="min-h-screen bg-background paper-texture">
      <NavHeader />
      <section className="relative flex min-h-[55vh] items-center justify-center overflow-hidden sm:min-h-[50vh]">
        <img
          src={heroBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        <div className="hero-overlay absolute inset-0" />

        <div className="relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="mb-3 flex items-center justify-center gap-2">
              <Disc3 className="h-5 w-5 text-primary animate-spin-slow" />
              <span className="font-body text-[11px] font-semibold uppercase tracking-[0.25em] text-primary">
                Community Poll
              </span>
            </div>

            <h1 className="mb-3 font-display text-5xl leading-[1.1] text-foreground sm:text-6xl md:text-7xl">
              Top Albums
              <br />
              <span className="text-gradient-retro italic">of 2025</span>
            </h1>

            <p className="mx-auto max-w-md font-body text-sm text-muted-foreground sm:text-base">
              What defined your year in music? Pick your favorites
              and see how your taste compares.
            </p>

            <p className="mt-3 font-body text-xs text-muted-foreground">
              Need a refresher on 2025 albums?{" "}
              <a
                href="https://en.wikipedia.org/wiki/List_of_2025_albums"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary underline underline-offset-2 hover:brightness-125 transition-colors"
              >
                Browse here
                <ExternalLink className="h-3 w-3" />
              </a>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="relative -mt-8 px-4 pb-16 sm:-mt-12">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          <AlbumForm />
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-6 text-center">
        <p className="font-body text-[10px] uppercase tracking-widest text-muted-foreground">
          © 2026 · built by Emma Farber; emjfarb@gmail.com
        </p>
      </footer>
    </div>
  );
};

export default Index;
