import { Check, Crown, Layers, Sparkles, Sprout, type LucideIcon } from "lucide-react";
import type { LandingCopy } from "@/content";
import { ScrollReveal, type RevealVariant } from "../motion/ScrollReveal";

interface PrestigePricingProps {
  copy: LandingCopy["pricing"];
}

const TIER_ICONS: LucideIcon[] = [Sprout, Layers, Crown];

function TierBadge({ index, highlighted }: { index: number; highlighted: boolean }) {
  const Icon = TIER_ICONS[index] ?? Sparkles;
  const tone = highlighted
    ? "bg-white/15 text-white"
    : "bg-lux-gold/15 text-lux-gold-deep dark:text-lux-gold";
  return (
    <span className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}>
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
}

export function PrestigePricing({ copy }: PrestigePricingProps) {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 overflow-x-clip bg-stone-50 px-5 py-14 transition-colors duration-200 sm:px-8 lg:py-20 dark:bg-[#0B0B0E]"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal
          variant="wipe-start"
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex rounded-full bg-lux-gold/10 px-3.5 py-1 text-xs font-semibold text-lux-gold-deep dark:bg-lux-gold/10 dark:text-lux-gold">
            {copy.badge}
          </span>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight ltr:tracking-tight rtl:tracking-normal text-stone-900 sm:text-4xl dark:text-white">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            {copy.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {copy.tiers.map((tier, index) => {
            const isHighlighted = Boolean(tier.highlighted);
            const cardVariant: RevealVariant =
              index === 0
                ? "slide-start"
                : index === 1
                  ? "zoom-pop"
                  : "slide-end";
            const cardDelay = index === 0 ? 0 : index === 1 ? 130 : 220;

            return (
              <ScrollReveal
                key={tier.name}
                variant={cardVariant}
                delayMs={cardDelay}
                className="flex"
              >
                <div
                  className={`relative flex w-full flex-col rounded-3xl p-8 text-start transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-9 ${
                    isHighlighted
                      ? "bg-gradient-to-b from-[#1C2230] to-lux-ink ring-1 ring-lux-gold/40 text-white shadow-2xl shadow-lux-gold/20 lg:-my-4"
                      : "border border-stone-200 bg-white dark:border-white/10 dark:bg-white/[0.03]"
                  }`}
                >
                  {isHighlighted && (
                    <div className="mb-5 inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/25">
                      {copy.popularBadge}
                    </div>
                  )}

                  <TierBadge index={index} highlighted={isHighlighted} />

                  <div className="mb-6">
                    <h3
                      className={`text-2xl font-bold ${
                        isHighlighted ? "text-white" : "text-stone-900 dark:text-white"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm ${
                        isHighlighted
                          ? "text-stone-300"
                          : "text-lux-gold-deep dark:text-lux-gold"
                      }`}
                    >
                      {tier.tagline}
                    </p>
                  </div>

                  <div
                    className={`mb-6 flex flex-wrap items-baseline gap-2 border-b pb-6 ${
                      isHighlighted
                        ? "border-white/20"
                        : "border-stone-200 dark:border-white/10"
                    }`}
                  >
                    <span
                      className={`text-4xl font-extrabold ${
                        isHighlighted ? "text-white" : "text-stone-900 dark:text-white"
                      }`}
                    >
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span
                        className={`text-sm ${
                          isHighlighted
                            ? "text-stone-300"
                            : "text-stone-500 dark:text-stone-400"
                        }`}
                      >
                        {tier.period}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mb-6 text-sm leading-relaxed ${
                      isHighlighted
                        ? "text-stone-200"
                        : "text-stone-600 dark:text-stone-400"
                    }`}
                  >
                    {tier.description}
                  </p>

                  <ul className="mb-8 flex-1 space-y-3.5">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                          isHighlighted
                            ? "text-white"
                            : "text-stone-700 dark:text-stone-300"
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isHighlighted
                              ? "text-white"
                              : "text-lux-gold-deep dark:text-lux-gold"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={tier.ctaHref}
                    className={`inline-flex min-h-[50px] w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                      isHighlighted
                        ? "bg-lux-gold text-lux-ink hover:bg-lux-gold-light"
                        : "border border-stone-300 bg-transparent text-stone-900 hover:border-lux-gold hover:text-lux-gold-deep dark:border-white/15 dark:text-white dark:hover:border-lux-gold/60 dark:hover:text-lux-gold"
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
