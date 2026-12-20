import { Info, Quote } from "lucide-react";
import type { LandingCopy } from "@/content";

interface TestimonialsProps {
  copy: LandingCopy["testimonials"];
}

export function Testimonials({ copy }: TestimonialsProps) {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-t border-gray-800/80 bg-gray-900/40 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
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

        <div className="mx-auto mb-10 flex max-w-3xl items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-start text-sm text-amber-200">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
            aria-hidden="true"
          />
          <p className="leading-relaxed">{copy.placeholderNotice}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {copy.items.map((item, idx) => (
            <figure
              key={`${item.role}-${idx}`}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-gray-700 bg-gray-900 p-7 text-start"
            >
              <div>
                <Quote
                  className="mb-4 h-6 w-6 text-violet-400/70"
                  aria-hidden="true"
                />
                <blockquote className="mb-6 text-sm leading-relaxed text-gray-300 sm:text-base">
                  {item.quote}
                </blockquote>
              </div>
              <figcaption className="border-t border-gray-800 pt-4">
                <p className="text-sm font-semibold text-white">{item.name}</p>
                <p className="mt-0.5 text-xs text-gray-400">
                  {item.role} · {item.company}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
