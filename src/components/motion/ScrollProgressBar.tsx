import { useEffect, useState } from "react";
import type { Locale } from "@/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ScrollProgressBarProps {
  variant: "default" | "prestige";
  locale: Locale;
}

export function ScrollProgressBar({ variant, locale }: ScrollProgressBarProps) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") {
      setProgress(0);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      const next = Math.min(1, Math.max(0, window.scrollY / scrollable));
      setProgress(next);
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  const barColorClass =
    variant === "prestige"
      ? "bg-gradient-to-r from-lux-gold-deep via-lux-gold to-lux-gold-light"
      : "bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
    >
      <div
        className={`h-full w-full ${barColorClass}`}
        style={{
          transform: `scaleX(${progress})`,
          transformOrigin: locale === "he" ? "right center" : "left center",
          willChange: "transform",
        }}
      />
    </div>
  );
}
