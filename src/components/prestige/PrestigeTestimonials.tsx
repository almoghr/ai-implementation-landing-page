import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { formatText, getCopy, type LandingCopy, type Locale } from "@/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ScrollReveal } from "../motion/ScrollReveal";

interface PrestigeTestimonialsProps {
  copy: LandingCopy["testimonials"];
  locale: Locale;
}

const DESKTOP_QUERY = "(min-width: 768px)";

const navButtonClass =
  "inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-stone-300 text-stone-700 transition-colors hover:border-lux-gold hover:text-lux-gold-deep disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-stone-300 disabled:hover:text-stone-700 dark:border-white/15 dark:text-stone-200 dark:hover:text-lux-gold dark:disabled:hover:border-white/15 dark:disabled:hover:text-stone-200";

export function PrestigeTestimonials({ copy, locale }: PrestigeTestimonialsProps) {
  const labels = getCopy(locale).ui.carousel;
  // Hebrew reads right to left, English left to right; the carousel follows the locale.
  const dir = locale === "he" ? "rtl" : "ltr";
  const total = copy.items.length;
  const reducedMotion = useReducedMotion();

  const trackRef = useRef<HTMLDivElement>(null);
  const [perView, setPerView] = useState(1);
  const [start, setStart] = useState(0);

  const maxStart = Math.max(0, total - perView);
  const starts = Array.from({ length: maxStart + 1 }, (_, i) => i);

  // Three cards per view on desktop, one on small screens.
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const update = () => setPerView(mq.matches ? 3 : 1);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Scroll the carousel track only. scrollIntoView would also scroll the page.
  // RTL tracks report negative scrollLeft, so the sign follows the direction.
  const scrollTrackTo = (target: number, smooth: boolean) => {
    const track = trackRef.current;
    const slide = track?.firstElementChild as HTMLElement | null | undefined;
    if (!track || !slide) return;
    const sign = dir === "rtl" ? -1 : 1;
    track.scrollTo({
      left: sign * target * slide.offsetWidth,
      behavior: smooth && !reducedMotion ? "smooth" : "auto",
    });
  };

  const goTo = (next: number) => {
    if (total === 0) return;
    const target = Math.min(Math.max(next, 0), maxStart);
    scrollTrackTo(target, true);
    setStart(target);
  };

  // Arrows stop at the ends instead of wrapping, so the track never sweeps back.
  const atStart = start <= 0;
  const atEnd = start >= maxStart;
  const goNext = () => goTo(start + 1);
  const goPrev = () => goTo(start - 1);

  // Keep the active position in sync when the user swipes or scrolls the track.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const slideWidth = track.firstElementChild?.clientWidth || 1;
        // scrollLeft is negative in RTL layouts, so use the absolute value.
        const nearest = Math.round(Math.abs(track.scrollLeft) / slideWidth);
        setStart(Math.min(maxStart, Math.max(0, nearest)));
      });
    };
    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      track.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [maxStart, perView]);

  // Arrow glyphs point in the direction the content moves.
  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;

  const slideWidthClass = perView === 3 ? "md:w-1/3" : "w-full";

  return (
    <section
      id="testimonials"
      className="scroll-mt-20 overflow-x-clip bg-white px-5 py-14 transition-colors duration-200 sm:px-8 lg:py-20 dark:bg-[#0E0E11]"
    >
      <div className="mx-auto max-w-6xl">
        <ScrollReveal variant="wipe-start" className="mx-auto mb-10 max-w-3xl text-center">
          <span className="mb-4 inline-flex rounded-full bg-lux-gold/10 px-3.5 py-1 text-xs font-semibold text-lux-gold-deep dark:text-lux-gold">
            {copy.badge}
          </span>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight ltr:tracking-tight rtl:tracking-normal text-stone-900 sm:text-4xl dark:text-white">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">{copy.subtitle}</p>
        </ScrollReveal>

        {copy.placeholderNotice && (
          <ScrollReveal
            variant="slide-end"
            delayMs={60}
            className="mx-auto mb-10 max-w-3xl rounded-2xl border border-lux-gold/40 bg-lux-gold/10 px-5 py-4 text-start text-sm text-stone-900 dark:border-lux-gold/30 dark:text-stone-300"
          >
            {copy.placeholderNotice}
          </ScrollReveal>
        )}

        <ScrollReveal variant="rise">
          <div
            dir={dir}
            role="region"
            aria-roledescription="carousel"
            aria-label={copy.title}
          >
            <div
              ref={trackRef}
              className="-mx-2 flex overflow-hidden scroll-smooth"
            >
              {copy.items.map((item, i) => (
                <div
                  key={`${item.role}-${i}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={formatText(labels.slide, { n: i + 1, total })}
                  className={`${slideWidthClass} shrink-0 snap-start px-2 pb-1`}
                >
                  <figure className="flex h-full flex-col justify-between rounded-3xl border border-stone-200 bg-stone-50/60 p-7 text-start sm:p-8 dark:border-white/10 dark:bg-white/[0.03]">
                    <div>
                      <span
                        aria-hidden="true"
                        className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-lux-gold/15 dark:bg-lux-gold/20"
                      >
                        <Quote className="h-5 w-5 text-lux-gold-deep dark:text-lux-gold" />
                      </span>
                      <blockquote className="mb-7 text-base leading-relaxed text-stone-700 dark:text-stone-300">
                        {item.quote}
                      </blockquote>
                    </div>
                    <figcaption className="border-t border-stone-200 pt-5 dark:border-white/10">
                      <p className="font-bold text-stone-900 dark:text-white">{item.name}</p>
                      <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                        {item.company ? `${item.role} · ${item.company}` : item.role}
                      </p>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>

            {maxStart > 0 && (
              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  aria-label={labels.prev}
                  onClick={goPrev}
                  disabled={atStart}
                  className={navButtonClass}
                >
                  <PrevIcon className="h-5 w-5" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  {starts.map((s) => (
                    <span
                      key={s}
                      aria-hidden="true"
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        s === start
                          ? "w-7 bg-lux-gold-deep dark:bg-lux-gold"
                          : "w-2.5 bg-stone-300 dark:bg-white/20"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  aria-label={labels.next}
                  onClick={goNext}
                  disabled={atEnd}
                  className={navButtonClass}
                >
                  <NextIcon className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
