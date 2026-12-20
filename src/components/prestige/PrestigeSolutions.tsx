import {
  Bot,
  FileSearch,
  Library,
  MessagesSquare,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { LandingCopy } from "@/content";
import { ScrollReveal } from "../motion/ScrollReveal";

interface PrestigeSolutionsProps {
  copy: LandingCopy["solutions"];
}

const SOLUTION_ICONS: LucideIcon[] = [Bot, Workflow, MessagesSquare, FileSearch, TrendingUp, Library];

export function PrestigeSolutions({ copy }: PrestigeSolutionsProps) {
  return (
    <section
      id="solutions"
      className="scroll-mt-20 overflow-x-clip bg-white px-5 py-14 transition-colors duration-200 sm:px-8 lg:py-20 dark:bg-[#0E0E11]"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal variant="wipe-start" className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-4 inline-flex rounded-full bg-lux-gold/10 px-3.5 py-1 text-xs font-semibold text-lux-gold-deep dark:text-lux-gold">
            {copy.badge}
          </span>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight ltr:tracking-tight rtl:tracking-normal text-stone-900 sm:text-4xl dark:text-white">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            {copy.subtitle}
          </p>
        </ScrollReveal>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {copy.items.map((item, index) => {
            const Icon = SOLUTION_ICONS[index] ?? Bot;
            return (
              <li key={item.title} className="flex">
                <ScrollReveal variant="rise" delayMs={(index % 3) * 110} className="flex w-full">
                  <article className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-stone-50/60 p-7 text-start transition-all duration-300 hover:-translate-y-1 hover:border-lux-gold/50 hover:bg-white hover:shadow-xl hover:shadow-black/5 sm:p-8 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-lux-gold/40 dark:hover:bg-white/[0.05] dark:hover:shadow-black/40">
                    <span
                      aria-hidden="true"
                      className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1C2230] to-lux-ink text-lux-gold shadow-md shadow-black/10 ring-1 ring-lux-gold/40 transition-transform duration-300 motion-safe:group-hover:scale-105 motion-safe:group-hover:-rotate-3"
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>

                    <h3 className="mb-3 text-xl font-bold text-stone-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
                      {item.description}
                    </p>

                    <div className="mt-auto pt-6">
                      <span
                        aria-hidden="true"
                        className="block h-0.5 w-12 origin-left rtl:origin-right bg-gradient-to-r from-lux-gold-deep via-lux-gold to-lux-gold-light transition-all duration-500 motion-safe:group-hover:w-full"
                      />
                    </div>
                  </article>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
