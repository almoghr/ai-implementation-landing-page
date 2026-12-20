import { useEffect, useRef, useState } from "react";

/**
 * Eases a displayed number toward `target`. When `instant` is true (reduced motion),
 * the value jumps straight to the target without animating.
 */
export function useAnimatedNumber(target: number, instant: boolean, duration = 600): number {
  const [display, setDisplay] = useState(target);
  // The value currently on screen; each new animation starts from here.
  const currentRef = useRef(target);

  useEffect(() => {
    if (instant) {
      currentRef.current = target;
      setDisplay(target);
      return;
    }

    const from = currentRef.current;
    if (from === target) return;

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = from + (target - from) * eased;
      currentRef.current = next;
      setDisplay(next);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, instant, duration]);

  return instant ? target : display;
}
