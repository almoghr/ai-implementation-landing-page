import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ParallaxLayerProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function ParallaxLayer({
  children,
  speed = -0.1,
  className = "",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") {
      setOffsetY(0);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const elementCenter = rect.top + rect.height * 0.5;
      const distance = elementCenter - viewportCenter;
      const isMobile = window.innerWidth < 768;
      const effectiveSpeed = isMobile ? speed * 0.35 : speed;
      const clamped = Math.max(-64, Math.min(64, distance * effectiveSpeed));
      setOffsetY(clamped);
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [reducedMotion, speed]);

  return (
    <div
      ref={ref}
      className={className}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `translate3d(0, ${offsetY.toFixed(1)}px, 0)`,
              willChange: "transform",
            }
      }
    >
      {children}
    </div>
  );
}
