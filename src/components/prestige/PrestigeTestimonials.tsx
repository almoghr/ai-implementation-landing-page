import type { LandingCopy } from "@/content";
import { ScrollReveal, type RevealVariant } from "../motion/ScrollReveal";
import type { PrestigeMotionMode } from "./PrestigeLandingPage";

interface PrestigeTestimonialsProps {
  copy: LandingCopy["testimonials"];
  motionMode?: PrestigeMotionMode;
}

export function PrestigeTestimonials({
  copy,
  motionMode = "editorial",
}: PrestigeTestimonialsProps) {
  const isExciting = motionMode === "exciting";

  return (
    <section
      id="testimonials"
      className="scroll-mt-20 overflow-x-clip border-t border-stone-200 bg-[#FAF9F6] px-5 py-20 transition-colors duration-200 sm:px-8 lg:py-28 dark:border-stone-800/90 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal
          variant={isExciting ? "wipe-start" : "editorial"}
          className="mx-auto mb-10 max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[#9A7B3E] dark:bg-[#C8A96E]"
            />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#9A7B3E] rtl:normal-case rtl:tracking-normal dark:text-[#C8A96E]">
              {copy.badge}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-6 bg-[#9A7B3E] dark:bg-[#C8A96E]"
            />
          </div>
          <h2 className="mb-4 font-serif text-3xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-[#141413] sm:text-4xl dark:text-stone-100">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            {copy.subtitle}
          </p>
        </ScrollReveal>

        <ScrollReveal
          variant={isExciting ? "slide-end" : "editorial"}
          delayMs={60}
          className="mx-auto mb-12 max-w-3xl rounded-sm border border-[#9A7B3E]/40 border-s-2 border-s-[#9A7B3E] bg-[#F3F1EC] px-5 py-4 text-start text-sm text-stone-700 dark:border-[#C8A96E]/30 dark:border-s-[#C8A96E] dark:bg-[#121214] dark:text-stone-300"
        >
          {copy.placeholderNotice}
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {copy.items.map((item, idx) => {
            const cardVariant: RevealVariant = isExciting
              ? idx === 0
                ? "slide-start"
                : idx === 1
                  ? "zoom-pop"
                  : "slide-end"
              : "editorial";
            const cardDelay = isExciting
              ? idx === 0
                ? 0
                : idx === 1
                  ? 110
                  : 200
              : idx * 90;

            return (
              <ScrollReveal
                key={`${item.role}-${idx}`}
                variant={cardVariant}
                delayMs={cardDelay}
                className="flex"
              >
                <figure className="flex w-full flex-col justify-between rounded-sm border border-dashed border-stone-300 bg-white p-8 text-start dark:border-stone-700 dark:bg-[#101012]">
                  <div>
                    <span
                      aria-hidden="true"
                      className="mb-3 block font-serif text-4xl leading-none text-[#9A7B3E]/60 dark:text-[#C8A96E]/60"
                    >
                      &ldquo;
                    </span>
                    <blockquote className="mb-8 text-sm leading-relaxed text-stone-700 sm:text-base dark:text-stone-300">
                      {item.quote}
                    </blockquote>
                  </div>
                  <figcaption className="border-t border-stone-200 pt-5 dark:border-stone-800">
                    <p className="font-serif text-base font-bold text-[#141413] dark:text-stone-100">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                      {item.role} · {item.company}
                    </p>
                  </figcaption>
                </figure>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
