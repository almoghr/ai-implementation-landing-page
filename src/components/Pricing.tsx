import { Check } from "lucide-react";
import type { LandingCopy } from "@/content";

interface PricingProps {
  copy: LandingCopy["pricing"];
}

export function Pricing({ copy }: PricingProps) {
  return (
    <section
      id="pricing"
      className="scroll-mt-20 border-t border-gray-800/80 bg-gray-900/40 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold text-violet-400">
            {copy.badge}
          </p>
          <h2 className="mb-4 text-3xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-white sm:text-4xl">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3 lg:items-stretch">
          {copy.tiers.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);

            return (
              <div
                key={tier.name}
                className={`relative flex flex-col rounded-2xl p-8 text-start transition-colors ${
                  isHighlighted
                    ? "border-2 border-violet-500 bg-violet-950/50 ring-4 ring-violet-500/20"
                    : "border border-gray-800 bg-gray-900"
                }`}
              >
                {isHighlighted && (
                  <div className="absolute -top-3.5 start-1/2 ltr:-translate-x-1/2 rtl:translate-x-1/2 whitespace-nowrap rounded-full bg-violet-600 px-4 py-1 text-xs font-semibold text-white shadow-md">
                    {copy.popularBadge}
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white">{tier.name}</h3>
                  <p className="mt-1 text-sm text-violet-300">{tier.tagline}</p>
                </div>

                <div className="mb-4 flex flex-wrap items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-white">
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className="text-sm text-gray-400">{tier.period}</span>
                  )}
                </div>

                <p className="mb-6 text-sm leading-relaxed text-gray-300">
                  {tier.description}
                </p>

                <ul className="mb-8 flex-1 space-y-3 border-t border-gray-800/80 pt-6">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-gray-200"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={tier.ctaHref}
                  className={`inline-flex min-h-[46px] w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-colors ${
                    isHighlighted
                      ? "bg-violet-600 text-white hover:bg-violet-500"
                      : "border border-gray-700 bg-gray-800/70 text-white hover:bg-gray-800"
                  }`}
                >
                  {tier.ctaLabel}
                </a>
              </div>
            );
          })}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-gray-400 sm:text-sm">
          {copy.disclaimer}
        </p>
      </div>
    </section>
  );
}
