import { ArrowRight, Sparkles } from "lucide-react";
import type { LandingCopy } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";
import { ParallaxLayer } from "../motion/ParallaxLayer";

interface PrestigeHeroProps {
  copy: LandingCopy["hero"];
}

export function PrestigeHero({ copy }: PrestigeHeroProps) {

  return (
    <section className="relative overflow-hidden px-5 pt-10 pb-14 transition-colors duration-200 sm:px-8 sm:pt-14 lg:pb-20">
      {/* Soft grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_50%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]"
      />

      {/* Glow blob */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 flex justify-center">
        <ParallaxLayer speed={-0.15}>
          <div
            aria-hidden="true"
            className="h-[520px] w-[520px] rounded-full bg-lux-gold/20 blur-3xl dark:bg-lux-ink/20"
          />
        </ParallaxLayer>
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-lux-gold/40 bg-lux-gold/10 px-3.5 py-1.5 text-xs font-semibold text-lux-gold-deep dark:border-lux-gold/30 dark:bg-lux-gold/10 dark:text-lux-gold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.badge}</span>
          </div>

          <h1 className="mb-6 text-4xl font-extrabold leading-[1.1] ltr:tracking-tight rtl:tracking-normal text-stone-900 sm:text-5xl lg:text-6xl dark:text-white">
            {copy.headlineLine1}
            <span className="mt-2 block bg-gradient-to-r from-lux-gold-deep via-lux-gold to-lux-gold-light bg-clip-text pb-1 text-transparent dark:from-lux-gold dark:via-lux-gold-light dark:to-[#F3E3C3]">
              {copy.headlineHighlight}
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            {copy.subheadline}
          </p>

          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={SITE_CONFIG.prestigeContactHref}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-lux-ink px-8 py-3 text-base dark:bg-lux-gold dark:text-lux-ink dark:hover:bg-lux-gold-light font-semibold text-white shadow-lg shadow-lux-gold/20 transition-all hover:-translate-y-0.5 hover:bg-lux-gold-deep"
            >
              <span>{copy.primaryCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </a>

            <a
              href="#how-it-works"
              className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-stone-300 bg-white px-7 py-3 text-base font-semibold text-stone-800 transition-colors hover:border-lux-gold/60 hover:text-lux-gold-deep dark:border-white/15 dark:bg-white/5 dark:text-stone-200 dark:hover:border-lux-gold/50 dark:hover:text-white"
            >
              {copy.secondaryCta}
            </a>
          </div>

          <p className="mt-5 text-sm text-stone-500 dark:text-stone-500">
            {copy.microCopy}
          </p>
        </div>

      </div>
    </section>
  );
}
