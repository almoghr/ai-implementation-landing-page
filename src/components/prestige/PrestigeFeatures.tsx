import { Check, Rocket, Search, Workflow, type LucideIcon } from "lucide-react";
import type { LandingCopy } from "@/content";
import { ScrollReveal } from "../motion/ScrollReveal";

interface PrestigeFeaturesProps {
  copy: LandingCopy["features"];
}

const STEP_ICONS: LucideIcon[] = [Search, Workflow, Rocket];

function StepIcon({ index }: { index: number }) {
  const Icon = STEP_ICONS[index] ?? Search;
  return <Icon className="h-5 w-5" aria-hidden="true" />;
}

export function PrestigeFeatures({ copy }: PrestigeFeaturesProps) {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 overflow-x-clip bg-white px-5 py-14 transition-colors duration-200 sm:px-8 lg:py-20 dark:bg-[#0E0E11]"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal variant="wipe-start" className="mb-10 max-w-3xl text-start">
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

        <div className="grid gap-6 lg:grid-cols-3">
          {copy.steps.map((step, index) => (
            <article
              key={step.stepLabel}
              id={`step-${index + 1}`}
              className="scroll-mt-28"
            >
              <ScrollReveal
                variant="rise"
                delayMs={index * 120}
                className="h-full"
              >
                <div className="group flex h-full flex-col rounded-3xl border border-stone-200/80 bg-stone-50/60 p-7 text-start transition-all duration-300 hover:-translate-y-1 hover:border-lux-gold/40 hover:bg-white hover:shadow-xl hover:shadow-black/5 sm:p-8 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-lux-gold/30 dark:hover:bg-white/[0.05] dark:hover:shadow-black/40">
                  <div className="mb-6 flex items-center justify-between">
                    <span
                      dir="ltr"
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lux-ink text-lux-gold dark:bg-lux-gold dark:text-lux-ink text-sm font-bold  shadow-md shadow-lux-gold/20"
                    >
                      <StepIcon index={index} />
                    </span>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-stone-600 ring-1 ring-stone-200 dark:bg-white/5 dark:text-stone-300 dark:ring-white/10">
                      {step.stepLabel}
                    </span>
                  </div>

                  <h3 className="mb-3 text-xl font-bold text-stone-900 sm:text-2xl dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                    {step.description}
                  </p>

                  <ul className="mt-auto space-y-3 border-t border-stone-200 pt-6 dark:border-white/10">
                    {step.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-stone-700 dark:text-stone-300"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lux-gold/15 dark:bg-lux-gold/20">
                          <Check
                            className="h-3 w-3 text-lux-gold-deep dark:text-lux-gold"
                            aria-hidden="true"
                          />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
