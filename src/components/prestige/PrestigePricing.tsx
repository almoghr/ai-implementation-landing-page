import { Check } from "lucide-react";
import type { LandingCopy } from "@/content";
import { ScrollReveal, type RevealVariant } from "../motion/ScrollReveal";
import type { PrestigeMotionMode } from "./PrestigeLandingPage";

interface PrestigePricingProps {
  copy: LandingCopy["pricing"];
  motionMode?: PrestigeMotionMode;
}

export function PrestigePricing({
  copy,
  motionMode = "editorial",
}: PrestigePricingProps) {
  const isExciting = motionMode === "exciting";

  return (
    <section
      id="pricing"
      className="scroll-mt-20 overflow-x-clip border-t border-stone-200 bg-[#FAF9F6] px-5 py-20 transition-colors duration-200 sm:px-8 lg:py-28 dark:border-stone-800/90 dark:bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal
          variant={isExciting ? "wipe-start" : "editorial"}
          className="mx-auto mb-16 max-w-3xl text-center"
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

        <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {copy.tiers.map((tier, index) => {
            const isHighlighted = Boolean(tier.highlighted);
            const cardVariant: RevealVariant = isExciting
              ? index === 0
                ? "slide-start"
                : index === 1
                  ? "zoom-pop"
                  : "slide-end"
              : "editorial";
            const cardDelay = isExciting
              ? index === 0
                ? 0
                : index === 1
                  ? 130
                  : 220
              : index * 90;

            return (
              <ScrollReveal
                key={tier.name}
                variant={cardVariant}
                delayMs={cardDelay}
                className="flex"
              >
                <div
                  className={`relative flex w-full flex-col rounded-sm p-8 text-start transition-colors sm:p-9 ${
                  isHighlighted
                    ? "border border-[#9A7B3E]/50 border-t-2 border-t-[#9A7B3E] bg-white shadow-md dark:border-[#C8A96E]/40 dark:border-t-[#C8A96E] dark:bg-[#141311] dark:shadow-none"
                    : "border border-stone-200 bg-white/80 dark:border-stone-800 dark:bg-[#101012]"
                }`}
              >
                {isHighlighted && (
                  <div className="mb-4 inline-flex w-fit items-center rounded-sm border border-[#9A7B3E]/40 bg-[#9A7B3E]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#9A7B3E] rtl:normal-case rtl:tracking-normal dark:border-[#C8A96E]/40 dark:bg-[#C8A96E]/10 dark:text-[#C8A96E]">
                    {copy.popularBadge}
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-serif text-2xl font-bold text-[#141413] dark:text-stone-100">
                    {tier.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#9A7B3E] dark:text-[#C8A96E]">
                    {tier.tagline}
                  </p>
                </div>

                <div className="mb-5 flex flex-wrap items-baseline gap-2 border-b border-stone-200 pb-6 dark:border-stone-800">
                  <span className="font-serif text-4xl font-bold text-[#141413] dark:text-stone-100">
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className="text-sm text-stone-500 dark:text-stone-400">
                      {tier.period}
                    </span>
                  )}
                </div>

                <p className="mb-6 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {tier.description}
                </p>

                <ul className="mb-8 flex-1 space-y-3.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-stone-700 dark:text-stone-300"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7B3E] dark:text-[#C8A96E]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={tier.ctaHref}
                  className={`inline-flex min-h-[48px] w-full items-center justify-center rounded-sm px-5 py-3 text-sm font-semibold transition-colors ${
                    isHighlighted
                      ? "bg-[#141413] text-[#FAF9F6] hover:bg-stone-800 dark:bg-[#C8A96E] dark:text-[#09090B] dark:hover:bg-[#D8BC87]"
                      : "border border-stone-300 bg-transparent text-stone-900 hover:border-[#9A7B3E] hover:text-[#9A7B3E] dark:border-stone-700 dark:text-stone-100 dark:hover:border-[#C8A96E] dark:hover:text-[#C8A96E]"
                  }`}
                >
                  {tier.ctaLabel}
                </a>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-stone-500 sm:text-sm dark:text-stone-400">
          {copy.disclaimer}
        </p>
      </div>
    </section>
  );
}
