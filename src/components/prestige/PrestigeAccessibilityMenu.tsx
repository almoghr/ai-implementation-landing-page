import { useEffect, useRef, useState } from "react";
import {
  Accessibility,
  Contrast,
  Minus,
  PauseCircle,
  Plus,
  RotateCcw,
  Underline,
  X,
} from "lucide-react";
import { getCopy, type Locale } from "@/content";

type FontStep = 0 | 1 | 2;

interface AccessibilityState {
  fontStep: FontStep;
  contrast: boolean;
  links: boolean;
  motion: boolean;
}

const STORAGE_KEY = "a11y-settings";
const DEFAULT_STATE: AccessibilityState = {
  fontStep: 0,
  contrast: false,
  links: false,
  motion: false,
};

function clampStep(value: unknown): FontStep {
  return value === 1 || value === 2 ? value : 0;
}

function readState(): AccessibilityState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AccessibilityState>;
    return {
      fontStep: clampStep(parsed.fontStep),
      contrast: parsed.contrast === true,
      links: parsed.links === true,
      motion: parsed.motion === true,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function applyState(state: AccessibilityState) {
  const el = document.documentElement;
  el.classList.toggle("a11y-font-1", state.fontStep === 1);
  el.classList.toggle("a11y-font-2", state.fontStep === 2);
  el.classList.toggle("a11y-contrast", state.contrast);
  el.classList.toggle("a11y-links", state.links);
  el.classList.toggle("a11y-no-motion", state.motion);
}

interface PrestigeAccessibilityMenuProps {
  locale: Locale;
}

export function PrestigeAccessibilityMenu({
  locale,
}: PrestigeAccessibilityMenuProps) {
  const copy = getCopy(locale).ui.accessibility;
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<AccessibilityState>(readState);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstControlRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const panelId = "a11y-menu-panel";

  useEffect(() => {
    applyState(state);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage may be unavailable (private mode); settings still apply for this visit.
    }
  }, [state]);

  useEffect(() => {
    if (open) {
      firstControlRef.current?.focus();
    } else if (wasOpenRef.current) {
      triggerRef.current?.focus();
    }
    wasOpenRef.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  const update = (patch: Partial<AccessibilityState>) =>
    setState((prev) => ({ ...prev, ...patch }));

  const toggleClass = (active: boolean) =>
    `flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:bg-stone-100 dark:hover:bg-white/5 ${
      active
        ? "text-lux-gold-deep dark:text-lux-gold"
        : "text-stone-800 dark:text-stone-200"
    }`;

  const stepBtn =
    "inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-stone-700 transition-colors hover:border-lux-gold hover:text-lux-gold-deep disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:text-stone-200 dark:hover:text-lux-gold";

  return (
    <div className="fixed bottom-4 end-4 z-[70] flex flex-col items-end">
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label={copy.title}
          className="mb-3 w-72 rounded-2xl border border-stone-200 bg-white p-4 text-start shadow-2xl dark:border-white/10 dark:bg-[#121214]"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-stone-900 dark:text-white">
              {copy.title}
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={copy.close}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mb-3 border-b border-stone-200 pb-3 dark:border-white/10">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-stone-800 dark:text-stone-200">
                {copy.textSize}
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400">
                {copy.stepLabels[state.fontStep]}
              </span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <button
                ref={firstControlRef}
                type="button"
                aria-label={copy.decrease}
                disabled={state.fontStep === 0}
                onClick={() =>
                  update({ fontStep: (state.fontStep - 1) as FontStep })
                }
                className={stepBtn}
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={copy.increase}
                disabled={state.fontStep === 2}
                onClick={() =>
                  update({ fontStep: (state.fontStep + 1) as FontStep })
                }
                className={stepBtn}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <button
              type="button"
              aria-pressed={state.contrast}
              onClick={() => update({ contrast: !state.contrast })}
              className={toggleClass(state.contrast)}
            >
              <span className="flex items-center gap-2.5">
                <Contrast className="h-4 w-4" aria-hidden="true" />
                {copy.contrast}
              </span>
              <span className="text-xs">{state.contrast ? "ON" : "OFF"}</span>
            </button>
            <button
              type="button"
              aria-pressed={state.links}
              onClick={() => update({ links: !state.links })}
              className={toggleClass(state.links)}
            >
              <span className="flex items-center gap-2.5">
                <Underline className="h-4 w-4" aria-hidden="true" />
                {copy.links}
              </span>
              <span className="text-xs">{state.links ? "ON" : "OFF"}</span>
            </button>
            <button
              type="button"
              aria-pressed={state.motion}
              onClick={() => update({ motion: !state.motion })}
              className={toggleClass(state.motion)}
            >
              <span className="flex items-center gap-2.5">
                <PauseCircle className="h-4 w-4" aria-hidden="true" />
                {copy.motion}
              </span>
              <span className="text-xs">{state.motion ? "ON" : "OFF"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setState(DEFAULT_STATE)}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-lux-gold hover:text-lux-gold-deep dark:border-white/15 dark:text-stone-200 dark:hover:text-lux-gold"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {copy.reset}
          </button>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        aria-label={copy.open}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-lux-ink text-lux-gold shadow-xl shadow-black/20 transition-transform hover:scale-105 dark:bg-lux-gold dark:text-lux-ink"
      >
        <Accessibility className="h-6 w-6" aria-hidden="true" />
      </button>
    </div>
  );
}
