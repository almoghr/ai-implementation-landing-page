import { ArrowRight, Check } from "lucide-react";
import type { LandingCopy } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";
import { ParallaxLayer } from "./motion/ParallaxLayer";
import { ScrollReveal } from "./motion/ScrollReveal";

interface CtaBannerProps {
  copy: LandingCopy["ctaBanner"];
}

export function CtaBanner({ copy }: CtaBannerProps) {
  return (
    <section
      id="book-call"
      className="scroll-mt-20 border-t border-gray-200 bg-white px-4 py-20 transition-colors duration-200 sm:px-6 lg:py-28 dark:border-gray-800/80 dark:bg-gray-950"
    >
      <ScrollReveal variant="scale">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-violet-300/70 bg-gradient-to-br from-violet-50 via-white to-fuchsia-50/70 px-6 py-14 text-center shadow-xl shadow-violet-200/50 sm:px-12 sm:py-20 dark:border-violet-500/30 dark:from-violet-950/80 dark:via-gray-900 dark:to-gray-950 dark:shadow-2xl dark:shadow-violet-950/40">
        <ParallaxLayer
          speed={-0.1}
          className="pointer-events-none absolute -top-24 start-1/2 h-72 w-72 ltr:-translate-x-1/2 rtl:translate-x-1/2"
        >
          <div
            aria-hidden="true"
            className="h-full w-full rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/20"
          />
        </ParallaxLayer>

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold text-violet-700 dark:text-violet-300">
            {copy.badge}
          </p>
          <h2 className="mb-5 text-3xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-gray-900 sm:text-4xl dark:text-white">
            {copy.title}
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-300">
            {copy.subtitle}
          </p>

          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={SITE_CONFIG.bookingUrl}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-violet-600 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-violet-500"
            >
              <span>{copy.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </a>

            <a
              href="#pricing"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-gray-300 bg-white/80 px-7 py-3 text-base font-semibold text-gray-800 transition-colors hover:border-gray-400 hover:bg-white dark:border-gray-700 dark:bg-gray-900/60 dark:text-gray-200 dark:hover:border-gray-600 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              {copy.secondaryCta}
            </a>
          </div>

          <ul className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-gray-200/80 pt-8 text-sm text-gray-700 sm:flex-row sm:flex-wrap sm:gap-6 dark:border-gray-800/80 dark:text-gray-300">
            {copy.trustSignals.map((signal) => (
              <li key={signal} className="inline-flex items-center gap-2">
                <Check
                  className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                  aria-hidden="true"
                />
                <span>{signal}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
}
