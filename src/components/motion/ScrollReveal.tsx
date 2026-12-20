import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type RevealVariant =
  | "rise"
  | "editorial"
  | "scale"
  | "slide-start"
  | "slide-end"
  | "wipe-start"
  | "zoom-pop";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  rise: "opacity-0 translate-y-6",
  editorial: "opacity-0 translate-y-4",
  scale: "opacity-0 translate-y-4 scale-[0.97]",
  "slide-start":
    "opacity-0 ltr:-translate-x-16 rtl:translate-x-16 scale-[0.96] blur-[5px]",
  "slide-end":
    "opacity-0 ltr:translate-x-16 rtl:-translate-x-16 scale-[0.96] blur-[5px]",
  "wipe-start": "opacity-0 ltr:-translate-x-10 rtl:translate-x-10",
  "zoom-pop": "opacity-0 translate-y-8 scale-[0.91] blur-[4px]",
};

const VISIBLE_CLASSES = "opacity-100 translate-x-0 translate-y-0 scale-100 blur-0";

const TRANSITION_CLASSES: Record<RevealVariant, string> = {
  rise: "transition-[opacity,transform] duration-700 ease-out",
  editorial:
    "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
  scale: "transition-[opacity,transform] duration-700 ease-out",
  "slide-start":
    "transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
  "slide-end":
    "transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
  "wipe-start":
    "transition-[opacity,transform] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]",
  "zoom-pop":
    "transition-[opacity,transform,filter] duration-700 ease-[cubic-bezier(0.34,1.35,0.64,1)]",
};

export function ScrollReveal({
  children,
  variant = "rise",
  delayMs = 0,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState<boolean>(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (
      !node ||
      typeof window === "undefined" ||
      !("IntersectionObserver" in window)
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [reducedMotion]);

  const show = reducedMotion || isVisible;

  return (
    <div
      ref={ref}
      style={
        delayMs > 0 && !reducedMotion
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={`${TRANSITION_CLASSES[variant]} motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:blur-none ${
        show ? VISIBLE_CLASSES : HIDDEN_CLASSES[variant]
      } ${className}`}
    >
      {children}
    </div>
  );
}
