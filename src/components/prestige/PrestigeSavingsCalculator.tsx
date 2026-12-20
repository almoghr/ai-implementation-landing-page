import { useMemo, useRef, useState, type ChangeEvent, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import { formatText, type LandingCopy, type Locale } from "@/content";
import type { CalculatorField } from "@/content/types";
import { useAnimatedNumber } from "@/hooks/useAnimatedNumber";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  activeCostError,
  computeCalculatorState,
  DEFAULT_HOURS_PER_MONTH,
  parseNumber,
  SAVINGS_LIMITS,
  type CalculatorRawInputs,
  type CostMode,
  type FieldError,
} from "@/lib/savings";
import { SITE_CONFIG } from "@/lib/site-config";
import { ScrollReveal } from "../motion/ScrollReveal";

interface PrestigeSavingsCalculatorProps {
  copy: LandingCopy["calculator"];
  locale: Locale;
}

type SliderKey = "employees" | "weeklyHours" | "savingPercent";
type TextKey = keyof Omit<CalculatorRawInputs, "mode">;

// Slider steps. Min and max come from SAVINGS_LIMITS so sliders and typed input share one range.
const SLIDER_STEP: Record<SliderKey, number> = { employees: 1, weeklyHours: 1, savingPercent: 1 };
const SLIDER_DEFAULTS: Record<SliderKey, number> = { employees: 10, weeklyHours: 5, savingPercent: 30 };

const MODES: CostMode[] = ["monthly", "hourly"];

const DEFAULT_RAW: Omit<CalculatorRawInputs, "mode"> = {
  employees: String(SLIDER_DEFAULTS.employees),
  weeklyHours: String(SLIDER_DEFAULTS.weeklyHours),
  savingPercent: String(SLIDER_DEFAULTS.savingPercent),
  monthlyCost: "15000",
  hourlyCost: "100",
  hoursPerMonth: String(DEFAULT_HOURS_PER_MONTH),
};

// Keys that could enter a negative, exponent or decimal into a whole-number field.
const BLOCKED_KEYS_INTEGER = new Set(["-", "+", "e", "E", "."]);
const BLOCKED_KEYS_DECIMAL = new Set(["-", "+", "e", "E"]);

export function PrestigeSavingsCalculator({ copy, locale }: PrestigeSavingsCalculatorProps) {
  const reducedMotion = useReducedMotion();

  const [mode, setMode] = useState<CostMode>("monthly");
  const [raw, setRaw] = useState<Omit<CalculatorRawInputs, "mode">>(DEFAULT_RAW);
  // Last valid slider position. Typing a valid number moves the slider; an invalid entry leaves it.
  const [sliderValues, setSliderValues] = useState<Record<SliderKey, number>>(SLIDER_DEFAULTS);
  const modeRefs = useRef<Record<CostMode, HTMLButtonElement | null>>({ monthly: null, hourly: null });

  const isRtl = locale === "he";
  const intlLocale = isRtl ? "he-IL" : "en-US";
  const integerFormat = useMemo(() => new Intl.NumberFormat(intlLocale, { maximumFractionDigits: 0 }), [intlLocale]);
  const hoursFormat = useMemo(() => new Intl.NumberFormat(intlLocale, { maximumFractionDigits: 1 }), [intlLocale]);
  const currencyFormat = useMemo(
    () => new Intl.NumberFormat(intlLocale, { style: "currency", currency: "ILS", maximumFractionDigits: 0 }),
    [intlLocale],
  );
  const rateFormat = useMemo(
    () => new Intl.NumberFormat(intlLocale, { style: "currency", currency: "ILS", maximumFractionDigits: 2 }),
    [intlLocale],
  );

  // All validation and math lives in lib/savings.ts. Results are null whenever any input is unusable.
  const state = computeCalculatorState({ mode, ...raw });
  const results = state.results;
  const costError = activeCostError(state, mode);

  const animatedHours = useAnimatedNumber(results?.monthlyHours ?? 0, reducedMotion);
  const animatedMonthly = useAnimatedNumber(results?.monthlyValue ?? 0, reducedMotion);
  const animatedAnnual = useAnimatedNumber(results?.annualValue ?? 0, reducedMotion);

  const DASH = "—";

  // --- Handlers ---
  const setSliderFromText = (key: SliderKey, text: string) => {
    const parsed = parseNumber(text, SAVINGS_LIMITS[key]);
    if (parsed.value !== null) {
      setSliderValues((prev) => ({ ...prev, [key]: parsed.value! }));
    }
  };

  const handleSlider = (key: SliderKey) => (event: ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value);
    setSliderValues((prev) => ({ ...prev, [key]: next }));
    setRaw((prev) => ({ ...prev, [key]: String(next) }));
  };

  const handleText = (key: TextKey) => (event: ChangeEvent<HTMLInputElement>) => {
    const text = event.target.value;
    setRaw((prev) => ({ ...prev, [key]: text }));
    if (key === "employees" || key === "weeklyHours" || key === "savingPercent") {
      setSliderFromText(key, text);
    }
  };

  const blockKeys = (blocked: Set<string>) => (event: KeyboardEvent<HTMLInputElement>) => {
    if (blocked.has(event.key)) event.preventDefault();
  };

  /**
   * Segmented control with standard radio-group keyboard behaviour (WAI-ARIA APG):
   * arrows move and select, Home/End jump to the ends, and the group is one Tab stop.
   * In RTL the horizontal arrows are mirrored so "forward" still means visually leftward.
   */
  const handleModeKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forwardKeys = isRtl ? ["ArrowLeft", "ArrowDown"] : ["ArrowRight", "ArrowDown"];
    const backwardKeys = isRtl ? ["ArrowRight", "ArrowUp"] : ["ArrowLeft", "ArrowUp"];
    let nextIndex: number | null = null;
    if (forwardKeys.includes(event.key)) nextIndex = (index + 1) % MODES.length;
    else if (backwardKeys.includes(event.key)) nextIndex = (index - 1 + MODES.length) % MODES.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = MODES.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    const nextMode = MODES[nextIndex];
    setMode(nextMode);
    modeRefs.current[nextMode]?.focus();
  };

  // --- Presentation helpers ---
  const errorMessage = (error: FieldError | null, key: TextKey) => {
    if (!error) return null;
    const limits = SAVINGS_LIMITS[key as keyof typeof SAVINGS_LIMITS] as { min: number; max?: number };
    return formatText(copy.errors[error], { min: limits.min, max: limits.max ?? "" });
  };

  // Copy keys match the locale files, which name the saving field "savingRate".
  const sliderCopy = (key: SliderKey) => copy.inputs[key === "savingPercent" ? "savingRate" : key];

  const sliderDisplay = (key: SliderKey, value: number) =>
    key === "savingPercent" ? `${value}%` : `${integerFormat.format(value)} ${sliderCopy(key).unit}`;

  const fieldErrorFor = (key: TextKey): FieldError | null => {
    const fields = state.fields;
    switch (key) {
      case "employees": return fields.employees.error;
      case "weeklyHours": return fields.weeklyHours.error;
      case "savingPercent": return fields.savingPercent.error;
      case "monthlyCost": return fields.monthlyCost.error;
      case "hourlyCost": return fields.hourlyCost.error;
      case "hoursPerMonth": return fields.hoursPerMonth.error;
    }
  };

  const formatResultCurrency = (value: number) => currencyFormat.format(value);

  const srSummary = results
    ? formatText(
        isRtl
          ? "בחודש: {hours} שעות שניתן לשחרר, בשווי של {monthly}. בשנה: שווי של {annual}. הערכת פרודוקטיביות, לא חיסכון כספי מובטח."
          : "Per month: {hours} hours could be freed up, worth {monthly}. Per year: worth {annual}. Productivity estimate, not guaranteed financial savings.",
        {
          hours: hoursFormat.format(results.monthlyHours),
          monthly: formatResultCurrency(results.monthlyValue),
          annual: formatResultCurrency(results.annualValue),
        },
      )
    : isRtl
      ? "נא להזין ערכים תקינים כדי לראות את התוצאות."
      : "Enter valid values to see the results.";

  const costKey: "monthlyCost" | "hourlyCost" = mode === "monthly" ? "monthlyCost" : "hourlyCost";
  const costField: CalculatorField = copy.inputs[costKey];
  const costErrorText = errorMessage(costError, costKey);

  const modeButtonClass = (active: boolean) =>
    `flex-1 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lux-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-lux-ink ${
      active ? "bg-lux-gold text-lux-ink shadow-md shadow-lux-gold/20" : "text-stone-300 hover:text-white"
    }`;

  const numberInputClass =
    "w-full min-w-0 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 text-base font-semibold tabular-nums text-white placeholder:text-stone-500 transition-colors focus:border-lux-gold focus:outline-none focus:ring-2 focus:ring-lux-gold/30 aria-[invalid=true]:border-red-400 aria-[invalid=true]:ring-red-400/30";

  const errorClass = "mt-2 text-xs font-semibold text-red-300";

  const renderSlider = (key: SliderKey) => {
    const range = SAVINGS_LIMITS[key];
    const value = sliderValues[key];
    const percent = ((value - range.min) / (range.max - range.min)) * 100;
    const id = `calc-${key}`;
    const errorId = `${id}-error`;
    const textError = fieldErrorFor(key);
    const message = errorMessage(textError, key);
    return (
      <div key={key} className="flex flex-col gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-stone-200 sm:text-base">
          {sliderCopy(key).label}
        </label>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <input
            id={id}
            type="range"
            min={range.min}
            max={range.max}
            step={SLIDER_STEP[key]}
            value={value}
            onChange={handleSlider(key)}
            aria-valuetext={sliderDisplay(key, value)}
            dir="ltr"
            style={{
              background: `linear-gradient(to right, #c9a96e ${percent}%, rgba(255,255,255,0.12) ${percent}%)`,
            }}
            className="calc-slider h-2 w-full min-w-0 flex-1 cursor-pointer appearance-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-lux-gold/60 focus-visible:ring-offset-2 focus-visible:ring-offset-lux-ink"
          />
          <div className="flex shrink-0 items-center gap-2 sm:w-44">
            <input
              aria-label={`${sliderCopy(key).label} (${sliderCopy(key).unit})`}
              type="number"
              inputMode="numeric"
              min={range.min}
              max={range.max}
              step={1}
              value={raw[key]}
              onChange={handleText(key)}
              onKeyDown={blockKeys(BLOCKED_KEYS_INTEGER)}
              aria-invalid={textError !== null}
              aria-describedby={message ? errorId : undefined}
              dir="ltr"
              className={`${numberInputClass} w-24 text-start sm:w-28`}
            />
            <span className="text-sm text-stone-400">{key === "savingPercent" ? "%" : sliderCopy(key).unit}</span>
          </div>
        </div>
        {message && (
          <p id={errorId} role="alert" className={errorClass}>
            {message}
          </p>
        )}
      </div>
    );
  };

  return (
    <section
      id="calculator"
      className="scroll-mt-20 relative overflow-hidden bg-lux-ink px-5 py-14 text-white [color-scheme:dark] sm:px-8 lg:py-20"
    >
      {/* Gold glow, the same palette as the hero aurora */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 h-[480px] bg-[radial-gradient(ellipse_50%_60%_at_50%_30%,rgba(201,162,39,0.22),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl">
        <ScrollReveal variant="wipe-start" className="mx-auto mb-12 max-w-3xl text-center">
          <span className="mb-4 inline-flex rounded-full border border-lux-gold/30 bg-lux-gold/10 px-3.5 py-1 text-xs font-semibold text-lux-gold">
            {copy.badge}
          </span>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight ltr:tracking-tight rtl:tracking-normal text-white sm:text-4xl">
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-stone-300 sm:text-lg">{copy.subtitle}</p>
        </ScrollReveal>

        <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          {/* Inputs */}
          <ScrollReveal variant="slide-start" className="flex">
            <div className="flex w-full min-w-0 flex-col gap-7 rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-8">
              {renderSlider("employees")}

              {/* Cost mode + numeric cost input */}
              <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                <div>
                  <p id="calc-cost-mode-label" className="mb-2 text-sm font-semibold text-stone-200 sm:text-base">
                    {copy.costMode.label}
                  </p>
                  <div
                    role="radiogroup"
                    aria-labelledby="calc-cost-mode-label"
                    className="flex gap-1 rounded-full border border-white/10 bg-white/5 p-1"
                  >
                    {MODES.map((option, index) => {
                      const active = mode === option;
                      return (
                        <button
                          key={option}
                          ref={(node) => {
                            modeRefs.current[option] = node;
                          }}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          tabIndex={active ? 0 : -1}
                          onClick={() => setMode(option)}
                          onKeyDown={(event) => handleModeKeyDown(event, index)}
                          className={modeButtonClass(active)}
                        >
                          {copy.costMode[option]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="calc-cost" className="mb-2 block text-sm font-semibold text-stone-200 sm:text-base">
                    {costField.label}
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      id="calc-cost"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step={mode === "monthly" ? 500 : 1}
                      value={mode === "monthly" ? raw.monthlyCost : raw.hourlyCost}
                      onChange={handleText(costKey)}
                      onKeyDown={blockKeys(BLOCKED_KEYS_DECIMAL)}
                      aria-invalid={costError !== null}
                      aria-describedby={`calc-cost-help${costErrorText ? " calc-cost-error" : ""}`}
                      dir="ltr"
                      className={`${numberInputClass} text-start`}
                    />
                    <span className="shrink-0 whitespace-nowrap text-sm text-stone-400">{costField.unit}</span>
                  </div>
                  <p id="calc-cost-help" className="mt-2 text-xs leading-relaxed text-stone-400">
                    {costField.help}
                  </p>
                  {costErrorText && (
                    <p id="calc-cost-error" role="alert" className={errorClass}>
                      {costErrorText}
                    </p>
                  )}
                </div>

                {mode === "monthly" && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="calc-hours-per-month" className="mb-2 block text-sm font-semibold text-stone-200">
                        {copy.inputs.hoursPerMonth.label}
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          id="calc-hours-per-month"
                          type="number"
                          inputMode="decimal"
                          min={1}
                          step={1}
                          value={raw.hoursPerMonth}
                          onChange={handleText("hoursPerMonth")}
                          onKeyDown={blockKeys(BLOCKED_KEYS_DECIMAL)}
                          aria-invalid={state.fields.hoursPerMonth.error !== null}
                          aria-describedby="calc-hours-help"
                          dir="ltr"
                          className={`${numberInputClass} text-start`}
                        />
                        <span className="shrink-0 whitespace-nowrap text-sm text-stone-400">
                          {copy.inputs.hoursPerMonth.unit}
                        </span>
                      </div>
                      <p id="calc-hours-help" className="mt-2 text-xs leading-relaxed text-stone-400">
                        {copy.inputs.hoursPerMonth.help}
                      </p>
                      {state.fields.hoursPerMonth.error && (
                        <p role="alert" className={errorClass}>
                          {errorMessage(state.fields.hoursPerMonth.error, "hoursPerMonth")}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col justify-end">
                      <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
                        {copy.derivedHourlyLabel}
                      </p>
                      <p className="text-lg font-bold tabular-nums text-lux-gold-light">
                        {state.derivedHourlyRate === null ? DASH : rateFormat.format(state.derivedHourlyRate)}
                        <span className="ms-2 text-sm font-semibold text-stone-400">{copy.inputs.hourlyCost.unit}</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {renderSlider("weeklyHours")}
              {renderSlider("savingPercent")}
            </div>
          </ScrollReveal>

          {/* Results */}
          <ScrollReveal variant="slide-end" className="flex">
            <div className="flex w-full min-w-0 flex-col gap-5">
              <div className="flex w-fit items-center gap-2 self-center rounded-full border border-lux-gold/30 bg-lux-gold/10 px-3.5 py-1 text-center text-xs font-semibold text-lux-gold">
                {copy.estimateBadge}
              </div>

              <div className="rounded-3xl bg-gradient-to-b from-[#1C2230] to-lux-ink p-6 text-center ring-1 ring-lux-gold/40 shadow-2xl shadow-lux-gold/10 sm:p-10">
                <p className="mb-2 text-sm font-semibold text-stone-300 sm:text-base">
                  {copy.results.annualValue.label}
                </p>
                <p aria-hidden="true" className="break-words text-4xl font-extrabold tabular-nums text-lux-gold sm:text-6xl">
                  {results ? formatResultCurrency(animatedAnnual) : DASH}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
                  <p className="mb-2 text-sm font-semibold text-stone-300">{copy.results.monthlyValue.label}</p>
                  <p aria-hidden="true" className="break-words text-3xl font-extrabold tabular-nums text-lux-gold sm:text-4xl">
                    {results ? formatResultCurrency(animatedMonthly) : DASH}
                  </p>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
                  <p className="mb-2 text-sm font-semibold text-stone-300">{copy.results.monthlyHours.label}</p>
                  <p aria-hidden="true" className="text-3xl font-extrabold tabular-nums text-lux-gold sm:text-4xl">
                    {results ? hoursFormat.format(animatedHours) : DASH}
                    {results && (
                      <span className="ms-2 text-base font-semibold text-stone-400">{copy.results.monthlyHours.unit}</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Screen-reader summary: updates once per change, not on every animation frame */}
              <p className="sr-only" aria-live="polite">
                {srSummary}
              </p>

              <a
                href={SITE_CONFIG.prestigeContactHref}
                className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-lux-gold px-7 py-3 text-center text-base font-semibold text-lux-ink shadow-lg shadow-lux-gold/20 transition-all hover:-translate-y-0.5 hover:bg-lux-gold-light"
              >
                <span>{copy.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform motion-safe:group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden="true" />
              </a>

              <p className="text-xs leading-relaxed text-stone-400 sm:text-sm">{copy.disclaimer}</p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
