import { ArrowRight, Check } from "lucide-react";
import type { LandingCopy } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";

interface CtaBannerProps {
  copy: LandingCopy["ctaBanner"];
}

export function CtaBanner({ copy }: CtaBannerProps) {
  return (
    <section
      id="book-call"
      className="scroll-mt-20 border-t border-gray-800/80 bg-gray-950 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-950/80 via-gray-900 to-gray-950 px-6 py-14 text-center shadow-2xl shadow-violet-950/40 sm:px-12 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 start-1/2 h-72 w-72 ltr:-translate-x-1/2 rtl:translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="mb-3 text-sm font-semibold text-violet-300">
            {copy.badge}
          </p>
          <h2 className="mb-5 text-3xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-white sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-gray-300 sm:text-lg">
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
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-gray-700 bg-gray-900/60 px-7 py-3 text-base font-semibold text-gray-200 transition-colors hover:border-gray-600 hover:bg-gray-800 hover:text-white"
            >
              {copy.secondaryCta}
            </a>
          </div>

          <ul className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-gray-800/80 pt-8 text-sm text-gray-300 sm:flex-row sm:flex-wrap sm:gap-6">
            {copy.trustSignals.map((signal) => (
              <li key={signal} className="inline-flex items-center gap-2">
                <Check
                  className="h-4 w-4 shrink-0 text-violet-400"
                  aria-hidden="true"
                />
                <span>{signal}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
