import { ArrowRight, CheckCircle2, Clock, Languages, ShieldCheck, type LucideIcon } from "lucide-react";
import type { LandingCopy } from "@/content";
import { SITE_CONFIG } from "@/lib/site-config";
import { ScrollReveal } from "../motion/ScrollReveal";

interface PrestigeCtaBannerProps {
  copy: LandingCopy["ctaBanner"];
}

const TRUST_ICONS: LucideIcon[] = [ShieldCheck, Clock, Languages];

function TrustIcon({ index }: { index: number }) {
  const Icon = TRUST_ICONS[index] ?? CheckCircle2;
  return <Icon className="h-4 w-4 shrink-0 text-white" aria-hidden="true" />;
}

export function PrestigeCtaBanner({ copy }: PrestigeCtaBannerProps) {
  return (
    <section
      id="book-call"
      className="scroll-mt-20 overflow-x-clip bg-white px-5 py-14 transition-colors duration-200 sm:px-8 lg:py-20 dark:bg-[#0E0E11]"
    >
      <ScrollReveal variant="zoom-pop">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0B0D12] via-[#1A1F2B] to-[#2B2418] px-6 py-16 text-center text-white shadow-2xl shadow-lux-gold/20 sm:px-14 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -start-24 h-72 w-72 rounded-full bg-white/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -end-24 h-72 w-72 rounded-full bg-lux-gold/30 blur-3xl"
          />

          <div className="relative">
            <span className="mb-5 inline-flex rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-white ring-1 ring-white/25">
              {copy.badge}
            </span>

            <h2 className="mx-auto mb-5 max-w-3xl text-3xl font-extrabold leading-tight ltr:tracking-tight rtl:tracking-normal sm:text-4xl">
              {copy.title}
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg">
              {copy.subtitle}
            </p>

            <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <a
                href={SITE_CONFIG.prestigeContactHref}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-lux-gold px-8 py-3 text-base font-semibold text-lux-ink shadow-lg transition-all hover:-translate-y-0.5 hover:bg-lux-gold-light"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </a>

              <a
                href="#pricing"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/40 px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
              >
                {copy.secondaryCta}
              </a>
            </div>

            <ul className="mt-10 flex flex-col items-center justify-center gap-3 border-t border-white/20 pt-8 text-xs text-stone-300 sm:flex-row sm:flex-wrap sm:gap-7 sm:text-sm">
              {copy.trustSignals.map((signal, index) => (
                <li key={signal} className="inline-flex items-center gap-2">
                  <TrustIcon index={index} />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
