import { ArrowRight } from "lucide-react";
import type { LandingCopy } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";
import { ScrollReveal } from "../motion/ScrollReveal";
import type { PrestigeMotionMode } from "./PrestigeLandingPage";

interface PrestigeCtaBannerProps {
  copy: LandingCopy["ctaBanner"];
  motionMode?: PrestigeMotionMode;
}

export function PrestigeCtaBanner({
  copy,
  motionMode = "editorial",
}: PrestigeCtaBannerProps) {
  const isExciting = motionMode === "exciting";

  return (
    <section
      id="book-call"
      className="scroll-mt-20 overflow-x-clip border-t border-stone-200 bg-[#F3F1EC] px-5 py-20 transition-colors duration-200 sm:px-8 lg:py-28 dark:border-stone-800/90 dark:bg-[#0C0C0E]"
    >
      <ScrollReveal variant={isExciting ? "zoom-pop" : "editorial"}>
      <div className="mx-auto max-w-5xl rounded-sm border border-[#9A7B3E]/40 bg-white p-2 shadow-sm dark:border-[#C8A96E]/35 dark:bg-[#121214] dark:shadow-none">
        <div className="rounded-sm border border-stone-200 px-6 py-14 text-center sm:px-14 sm:py-20 dark:border-stone-800/90">
          <div className="mb-5 inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#9A7B3E] dark:bg-[#C8A96E]"
            />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#9A7B3E] rtl:normal-case rtl:tracking-normal dark:text-[#C8A96E]">
              {copy.badge}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#9A7B3E] dark:bg-[#C8A96E]"
            />
          </div>

          <h2 className="mx-auto mb-5 max-w-3xl font-serif text-3xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-[#141413] sm:text-4xl dark:text-stone-100">
            {copy.title}
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            {copy.subtitle}
          </p>

          <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={SITE_CONFIG.bookingUrl}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm bg-[#141413] px-8 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-stone-800 sm:text-base dark:bg-[#C8A96E] dark:text-[#09090B] dark:hover:bg-[#D8BC87]"
            >
              <span>{copy.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 rtl:rotate-180"
                aria-hidden="true"
              />
            </a>

            <a
              href="#pricing"
              className="inline-flex min-h-[50px] items-center justify-center rounded-sm border border-stone-300 px-7 py-3 text-sm font-semibold text-stone-800 transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E] sm:text-base dark:border-stone-700 dark:text-stone-200 dark:hover:border-[#C8A96E] dark:hover:text-[#C8A96E]"
            >
              {copy.secondaryCta}
            </a>
          </div>

          <ul className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-stone-200 pt-8 text-xs text-stone-600 sm:flex-row sm:flex-wrap sm:gap-7 sm:text-sm dark:border-stone-800 dark:text-stone-400">
            {copy.trustSignals.map((signal) => (
              <li key={signal} className="inline-flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#9A7B3E] dark:bg-[#C8A96E]"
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
