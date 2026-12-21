import { BrainCircuit, Coins, Cpu, Handshake, type LucideIcon } from "lucide-react";
import type { LandingCopy } from "@/content";
import { ScrollReveal } from "../motion/ScrollReveal";
import { AiCircuitBackground } from "./AiCircuitBackground";

interface PrestigeAboutProps {
  copy: LandingCopy["about"];
}

const STRENGTH_ICONS: LucideIcon[] = [Cpu, Coins, BrainCircuit, Handshake];

export function PrestigeAbout({ copy }: PrestigeAboutProps) {
  return (
    <section
      id="about"
      className="scroll-mt-20 relative overflow-hidden bg-stone-50 px-5 py-14 transition-colors duration-200 sm:px-8 lg:py-20 dark:bg-[#0B0B0E]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70">
        <AiCircuitBackground />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <ScrollReveal variant="wipe-start" className="text-start">
          <span className="mb-4 inline-flex rounded-full bg-lux-gold/10 px-3.5 py-1 text-xs font-semibold text-lux-gold-deep dark:text-lux-gold">
            {copy.badge}
          </span>
          <h2 className="mb-6 text-3xl font-extrabold leading-tight ltr:tracking-tight rtl:tracking-normal text-stone-900 sm:text-4xl dark:text-white">
            {copy.title}
          </h2>
          <div className="space-y-5 border-s-2 border-lux-gold/60 ps-6">
            {copy.intro.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
                {paragraph}
              </p>
            ))}
          </div>
        </ScrollReveal>

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {copy.strengths.map((strength, index) => {
            const Icon = STRENGTH_ICONS[index] ?? Cpu;
            return (
              <li key={strength} className="flex">
                <ScrollReveal variant="rise" delayMs={index * 110} className="flex w-full">
                  <div className="group flex w-full flex-col gap-4 rounded-3xl border border-stone-200 bg-white/80 p-6 text-start shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-lux-gold/50 hover:shadow-xl hover:shadow-black/5 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-lux-gold/40 dark:hover:shadow-black/40">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1C2230] to-lux-ink text-lux-gold ring-1 ring-lux-gold/40 transition-transform duration-300 motion-safe:group-hover:scale-105"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <p className="text-base font-bold leading-snug text-stone-900 dark:text-white">
                      {strength}
                    </p>
                  </div>
                </ScrollReveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
