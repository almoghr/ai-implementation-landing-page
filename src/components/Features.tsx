import { Check } from "lucide-react";
import type { LandingCopy } from "@/content";

interface FeaturesProps {
  copy: LandingCopy["features"];
}

export function Features({ copy }: FeaturesProps) {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-t border-gray-800/80 bg-gray-950 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-16 max-w-3xl text-center">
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

        <div className="space-y-16 lg:space-y-24">
          {copy.steps.map((step, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={step.stepLabel}
                className={`flex flex-col items-center gap-10 lg:flex-row lg:gap-14 ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className="w-full text-start lg:w-1/2">
                  <div className="mb-4 inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold text-violet-300">
                    {step.stepLabel}
                  </div>
                  <h3 className="mb-4 text-2xl font-bold leading-snug ltr:tracking-tight rtl:tracking-normal text-white sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mb-6 text-base leading-relaxed text-gray-300 sm:text-lg">
                    {step.description}
                  </p>
                  <ul className="space-y-3">
                    {step.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-gray-300 sm:text-base"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-violet-400">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="w-full lg:w-1/2">
                  <div className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 shadow-xl shadow-black/40">
                    <img
                      src={step.imageSrc}
                      alt={step.imageAlt}
                      width={800}
                      height={520}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
