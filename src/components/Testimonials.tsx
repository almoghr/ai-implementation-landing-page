import { Info, Quote } from "lucide-react";
import type { LandingCopy } from "@/content";
import { ScrollReveal } from "./motion/ScrollReveal";

interface TestimonialsProps {
  copy: LandingCopy["testimonials"];
}

export function Testimonials({ copy }: TestimonialsProps) {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-t border-gray-200 bg-gray-50 px-4 py-20 transition-colors duration-200 sm:px-6 lg:py-28 dark:border-gray-800/80 dark:bg-gray-900/40"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal variant="rise" className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold text-violet-600 dark:text-violet-400">
            {copy.badge}
          </p>
          <h2 className="mb-4 text-3xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-gray-900 sm:text-4xl dark:text-white">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-gray-600 sm:text-lg dark:text-gray-400">
            {copy.subtitle}
          </p>
        </ScrollReveal>

        <ScrollReveal
          variant="rise"
          delayMs={60}
          className="mx-auto mb-10 flex max-w-3xl items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-start text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
            aria-hidden="true"
          />
          <p className="leading-relaxed">{copy.placeholderNotice}</p>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {copy.items.map((item, idx) => (
            <ScrollReveal
              key={`${item.role}-${idx}`}
              variant="rise"
              delayMs={idx * 100}
              className="flex"
            >
              <figure className="flex w-full flex-col justify-between rounded-2xl border border-dashed border-gray-300 bg-white p-7 text-start shadow-sm dark:border-gray-700 dark:bg-gray-900 dark:shadow-none">
              <div>
                <Quote
                  className="mb-4 h-6 w-6 text-violet-500/70 dark:text-violet-400/70"
                  aria-hidden="true"
                />
                <blockquote className="mb-6 text-sm leading-relaxed text-gray-700 sm:text-base dark:text-gray-300">
                  {item.quote}
                </blockquote>
              </div>
              <figcaption className="border-t border-gray-200 pt-4 dark:border-gray-800">
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                  {item.role} · {item.company}
                </p>
              </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
