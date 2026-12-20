import { ArrowRight } from "lucide-react";
import type { LandingCopy, Locale } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";
import { ParallaxLayer } from "../motion/ParallaxLayer";
import type { PrestigeMotionMode } from "./PrestigeLandingPage";

interface PrestigeHeroProps {
  copy: LandingCopy["hero"];
  steps: LandingCopy["features"]["steps"];
  locale: Locale;
  motionMode?: PrestigeMotionMode;
}

export function PrestigeHero({
  copy,
  steps,
  locale,
  motionMode = "editorial",
}: PrestigeHeroProps) {
  const isExciting = motionMode === "exciting";
  const briefLabel =
    locale === "he" ? "תכנית היישום" : "Engagement Architecture";

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] px-5 pt-16 pb-20 transition-colors duration-200 sm:px-8 sm:pt-24 lg:pb-28 dark:bg-[#09090B]">
      {/* Subtle architectural grid lines */}
      <ParallaxLayer
        speed={isExciting ? -0.12 : -0.08}
        className="pointer-events-none absolute inset-0"
      >
        <div
          aria-hidden="true"
          className="h-full w-full bg-[linear-gradient(to_right,rgba(154,123,62,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(154,123,62,0.06)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_55%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(200,169,110,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(200,169,110,0.05)_1px,transparent_1px)]"
        />
      </ParallaxLayer>

      <div className="relative z-10 mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        {/* Start Column — Editorial Copy */}
        <div className="text-start lg:col-span-7">
          <div className="mb-7 inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#9A7B3E] dark:bg-[#C8A96E]"
            />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#9A7B3E] rtl:normal-case rtl:tracking-normal dark:text-[#C8A96E]">
              {copy.badge}
            </span>
          </div>

          <h1 className="mb-7 font-serif text-4xl font-bold leading-[1.14] ltr:tracking-tight rtl:tracking-normal text-[#141413] sm:text-5xl lg:text-[3.5rem] dark:text-stone-100">
            {copy.headlineLine1}
            <span className="mt-2 block text-[#9A7B3E] dark:text-[#C8A96E]">
              {copy.headlineHighlight}
            </span>
          </h1>

          <p className="mb-10 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            {copy.subheadline}
          </p>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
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
              href="#how-it-works"
              className="inline-flex min-h-[50px] items-center justify-center rounded-sm border border-stone-300 bg-transparent px-7 py-3 text-sm font-semibold text-stone-800 transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E] sm:text-base dark:border-stone-700 dark:text-stone-200 dark:hover:border-[#C8A96E] dark:hover:text-[#C8A96E]"
            >
              {copy.secondaryCta}
            </a>
          </div>

          <p className="mt-5 text-xs text-stone-500 sm:text-sm dark:text-stone-500">
            {copy.microCopy}
          </p>
        </div>

        {/* End Column — Executive Engagement Architecture Brief */}
        <aside className="lg:col-span-5">
          {isExciting ? (
            <ParallaxLayer speed={-0.06}>
              <div className="rounded-sm border border-stone-300/90 border-t-2 border-t-[#9A7B3E] bg-white p-7 shadow-sm sm:p-9 dark:border-stone-800 dark:border-t-[#C8A96E] dark:bg-[#121214] dark:shadow-none">
                <div className="mb-6 flex items-center justify-between border-b border-stone-200 pb-4 dark:border-stone-800">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#9A7B3E] rtl:normal-case rtl:tracking-normal dark:text-[#C8A96E]">
                    {briefLabel}
                  </span>
                  <span
                    dir="ltr"
                    className="font-serif text-xs text-stone-500 dark:text-stone-400"
                  >
                    01 — 03
                  </span>
                </div>

                <ol className="divide-y divide-stone-200 dark:divide-stone-800/90">
                  {steps.map((step, index) => (
                    <li key={step.stepLabel}>
                      <a
                        href={`#step-${index + 1}`}
                        onClick={(e) => {
                          const target = document.getElementById(
                            `step-${index + 1}`,
                          );
                          if (!target) return;
                          e.preventDefault();
                          target.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }}
                        className="group flex items-start gap-4 py-5 transition-colors first:pt-1 last:pb-1"
                      >
                        <span
                          dir="ltr"
                          className="font-serif text-2xl font-bold leading-none text-[#9A7B3E] dark:text-[#C8A96E]"
                        >
                          {`0${index + 1}`}
                        </span>
                        <div className="text-start">
                          <h2 className="font-serif text-lg font-bold text-[#141413] transition-colors group-hover:text-[#9A7B3E] dark:text-stone-100 dark:group-hover:text-[#C8A96E]">
                            {step.title}
                          </h2>
                          <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                            {step.bullets[0]}
                          </p>
                        </div>
                      </a>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 border-t border-stone-200 pt-5 text-start dark:border-stone-800">
                  <p className="text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                    {locale === "he"
                      ? "ליווי אישי של בעלי עסקים ומנהלי תפעול · עברית ואנגלית"
                      : "Direct senior-level advisory for SMB leadership · Hebrew & English"}
                  </p>
                </div>
              </div>
            </ParallaxLayer>
          ) : (
            <div className="rounded-sm border border-stone-300/90 border-t-2 border-t-[#9A7B3E] bg-white p-7 shadow-sm sm:p-9 dark:border-stone-800 dark:border-t-[#C8A96E] dark:bg-[#121214] dark:shadow-none">
              <div className="mb-6 flex items-center justify-between border-b border-stone-200 pb-4 dark:border-stone-800">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#9A7B3E] rtl:normal-case rtl:tracking-normal dark:text-[#C8A96E]">
                  {briefLabel}
                </span>
                <span
                  dir="ltr"
                  className="font-serif text-xs text-stone-500 dark:text-stone-400"
                >
                  01 — 03
                </span>
              </div>

              <ol className="divide-y divide-stone-200 dark:divide-stone-800/90">
                {steps.map((step, index) => (
                  <li key={step.stepLabel}>
                    <a
                      href={`#step-${index + 1}`}
                      onClick={(e) => {
                        const target = document.getElementById(
                          `step-${index + 1}`,
                        );
                        if (!target) return;
                        e.preventDefault();
                        target.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                      }}
                      className="group flex items-start gap-4 py-5 transition-colors first:pt-1 last:pb-1"
                    >
                      <span
                        dir="ltr"
                        className="font-serif text-2xl font-bold leading-none text-[#9A7B3E] dark:text-[#C8A96E]"
                      >
                        {`0${index + 1}`}
                      </span>
                      <div className="text-start">
                        <h2 className="font-serif text-lg font-bold text-[#141413] transition-colors group-hover:text-[#9A7B3E] dark:text-stone-100 dark:group-hover:text-[#C8A96E]">
                          {step.title}
                        </h2>
                        <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                          {step.bullets[0]}
                        </p>
                      </div>
                    </a>
                  </li>
                ))}
              </ol>

              <div className="mt-6 border-t border-stone-200 pt-5 text-start dark:border-stone-800">
                <p className="text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                  {locale === "he"
                    ? "ליווי אישי של בעלי עסקים ומנהלי תפעול · עברית ואנגלית"
                    : "Direct senior-level advisory for SMB leadership · Hebrew & English"}
                </p>
              </div>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
