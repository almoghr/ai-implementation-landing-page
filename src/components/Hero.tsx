import { ArrowRight } from "lucide-react";
import type { LandingCopy } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";
import { ParallaxLayer } from "./motion/ParallaxLayer";

interface HeroProps {
  copy: LandingCopy["hero"];
}

export function Hero({ copy }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-white px-4 pt-12 pb-20 transition-colors duration-200 sm:px-6 sm:pt-16 lg:pt-20 lg:pb-28 dark:bg-gray-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-violet-100/70 via-white/30 to-transparent dark:from-violet-900/25 dark:via-gray-950/10 dark:to-transparent"
      />
      <ParallaxLayer
        speed={-0.16}
        className="pointer-events-none absolute -top-44 start-1/2 h-[560px] w-[560px] ltr:-translate-x-1/2 rtl:translate-x-1/2"
      >
        <div
          aria-hidden="true"
          className="h-full w-full rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-600/20"
        />
      </ParallaxLayer>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/70 bg-violet-50 px-4 py-1.5 text-sm font-medium text-violet-700 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-violet-600 dark:bg-violet-400"
          />
          <span>{copy.badge}</span>
        </div>

        <h1 className="mx-auto mb-6 max-w-4xl text-4xl font-bold leading-tight ltr:tracking-tight rtl:tracking-normal text-gray-900 sm:text-5xl md:text-6xl dark:text-white">
          {copy.headlineLine1}{" "}
          <span className="mt-1 block bg-gradient-to-r from-violet-600 via-fuchsia-600 to-pink-600 bg-clip-text text-transparent dark:from-violet-400 dark:via-fuchsia-400 dark:to-pink-400">
            {copy.headlineHighlight}
          </span>
        </h1>

        <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg md:text-xl dark:text-gray-300">
          {copy.subheadline}
        </p>

        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <a
            href={SITE_CONFIG.bookingUrl}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-3 text-base font-semibold text-white shadow-lg shadow-violet-500/20 transition-colors hover:bg-violet-500 dark:shadow-violet-900/30"
          >
            <span>{copy.primaryCta}</span>
            <ArrowRight
              className="h-4 w-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </a>

          <a
            href="#how-it-works"
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-gray-300 bg-white px-7 py-3 text-base font-semibold text-gray-800 transition-colors hover:border-gray-400 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900/60 dark:text-gray-200 dark:hover:border-gray-600 dark:hover:bg-gray-800 dark:hover:text-white"
          >
            {copy.secondaryCta}
          </a>
        </div>

        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          {copy.microCopy}
        </p>

        <ParallaxLayer speed={-0.05} className="mx-auto mt-12 max-w-4xl sm:mt-16">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-950 shadow-2xl shadow-gray-300/60 dark:border-gray-800 dark:bg-gray-900/60 dark:shadow-violet-950/40">
            <img
              src="/images/hero-ai-workflow.svg"
              alt={copy.visualAlt}
              width={960}
              height={540}
              fetchPriority="high"
              decoding="async"
              className="h-auto w-full"
            />
          </div>
        </ParallaxLayer>
      </div>
    </section>
  );
}
