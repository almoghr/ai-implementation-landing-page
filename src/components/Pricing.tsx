import { Check } from "lucide-react";
import type { LandingCopy } from "@/content";
import { ScrollReveal } from "./motion/ScrollReveal";

interface PricingProps {
  copy: LandingCopy["pricing"];
}

export function Pricing({ copy }: PricingProps) {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-t border-gray-200 bg-gray-50 px-4 py-20 transition-colors duration-200 sm:px-6 lg:py-28 dark:border-gray-800/80 dark:bg-gray-900/40"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal variant="rise" className="mx-auto mb-14 max-w-3xl text-center">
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

        <div className="grid gap-8 lg:grid-cols-3 lg:items-stretch">
          {copy.tiers.map((tier, index) => {
            const isHighlighted = Boolean(tier.highlighted);

            return (
              <ScrollReveal
                key={tier.name}
                variant="rise"
                delayMs={index * 100}
                className="flex"
              >
                <div
                  className={`relative flex  w-full flex-col rounded-2xl p-8 text-start transition-colors ${isHighlighted
                    ? "border-2 border-violet-500 bg-violet-50/70 shadow-lg shadow-violet-500/10 ring-4 ring-violet-500/15 dark:bg-violet-950/50 dark:shadow-none dark:ring-violet-500/20"
                    : "border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900 dark:shadow-none"
                    }`}
                >
                  <div className="mb-6">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {tier.name}
                      </h3>
                      {isHighlighted && (
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-violet-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                          {copy.popularBadge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-violet-700 dark:text-violet-300">
                      {tier.tagline}
                    </p>
                  </div>

                  <div className="mb-4 flex flex-wrap items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-gray-900 dark:text-white">
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {tier.period}
                      </span>
                    )}
                  </div>

                  <p className="mb-6 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {tier.description}
                  </p>

                  <ul className="mb-8 flex-1 space-y-3 border-t border-gray-200 pt-6 dark:border-gray-800/80">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-700 dark:text-gray-200"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-400"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={tier.ctaHref}
                    className={`inline-flex min-h-[46px] w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${isHighlighted
                      ? "bg-violet-600 text-white hover:bg-violet-500"
                      : "border border-gray-300 bg-gray-50 text-gray-900 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800/70 dark:text-white dark:hover:bg-gray-800"
                      }`}
                  >
                    {tier.ctaLabel}
                  </a>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-gray-500 sm:text-sm dark:text-gray-400">
          {copy.disclaimer}
        </p>
      </div>
    </section>
  );
}
