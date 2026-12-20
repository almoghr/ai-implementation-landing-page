// Pure calculation and validation for the AI savings calculator.
// No React or DOM imports, so it can be unit-tested with `node --test`.

export const WEEKS_PER_MONTH = 52 / 12;
export const DEFAULT_HOURS_PER_MONTH = 182;

export type CostMode = "monthly" | "hourly";

export type FieldError = "empty" | "negative" | "invalid" | "notInteger" | "outOfRange" | "zeroHours";

export interface ParseResult {
  /** The parsed number, or null when the raw text is not usable. */
  value: number | null;
  error: FieldError | null;
}

export interface ParseOptions {
  min: number;
  max?: number;
  integer?: boolean;
  /** When true, zero is rejected (used for working hours, which divide the monthly cost). */
  positive?: boolean;
}

/** Parses a user-entered number and reports why it cannot be used, instead of coercing it to zero. */
export function parseNumber(raw: string, options: ParseOptions): ParseResult {
  const trimmed = raw.trim();
  if (trimmed === "") return { value: null, error: "empty" };

  const n = Number(trimmed);
  if (!Number.isFinite(n)) return { value: null, error: "invalid" };
  if (n < 0) return { value: null, error: "negative" };
  if (options.integer && !Number.isInteger(n)) return { value: null, error: "notInteger" };
  if (options.positive && n === 0) return { value: null, error: "zeroHours" };
  if (n < options.min || (options.max !== undefined && n > options.max)) {
    return { value: null, error: "outOfRange" };
  }
  return { value: n, error: null };
}

/** Hourly rate for a monthly employer cost, using the working hours assumption. */
export function hourlyRateFromMonthly(monthlyCost: number, hoursPerMonth: number): number {
  return monthlyCost / hoursPerMonth;
}

export interface SavingsInputs {
  employees: number;
  weeklyHours: number;
  savingPercent: number;
  hourlyRate: number;
}

export interface SavingsResults {
  monthlyHours: number;
  monthlyValue: number;
  annualValue: number;
}

/**
 * Productivity estimate, not guaranteed savings.
 * Monthly hours = employees × weekly hours × (52/12) × saving % / 100.
 * Monthly value = monthly hours × hourly rate. Annual value = monthly value × 12.
 */
export function calculateSavings({ employees, weeklyHours, savingPercent, hourlyRate }: SavingsInputs): SavingsResults {
  const monthlyHours = (employees * weeklyHours * WEEKS_PER_MONTH * savingPercent) / 100;
  const monthlyValue = monthlyHours * hourlyRate;
  return { monthlyHours, monthlyValue, annualValue: monthlyValue * 12 };
}

export interface CalculatorRawInputs {
  mode: CostMode;
  employees: string;
  weeklyHours: string;
  savingPercent: string;
  monthlyCost: string;
  hourlyCost: string;
  hoursPerMonth: string;
}

export const SAVINGS_LIMITS = {
  employees: { min: 1, max: 100, integer: true },
  weeklyHours: { min: 1, max: 30, integer: true },
  savingPercent: { min: 10, max: 90, integer: true },
  monthlyCost: { min: 0 },
  hourlyCost: { min: 0 },
  hoursPerMonth: { min: 0, positive: true },
} as const satisfies Record<string, ParseOptions>;

export interface CalculatorState {
  /** Parsed value of each field, or the error that prevents using it. */
  fields: {
    employees: ParseResult;
    weeklyHours: ParseResult;
    savingPercent: ParseResult;
    monthlyCost: ParseResult;
    hourlyCost: ParseResult;
    hoursPerMonth: ParseResult;
  };
  /** Hourly rate used by the results, or null when the active cost input is not usable. */
  hourlyRate: number | null;
  /** Hourly rate derived from the monthly cost (monthly mode only). */
  derivedHourlyRate: number | null;
  /** Results, or null when any field needed for them is invalid. Show a dash in that case. */
  results: SavingsResults | null;
}

/** Validates every field and computes the results for the current mode. */
export function computeCalculatorState(raw: CalculatorRawInputs): CalculatorState {
  const fields = {
    employees: parseNumber(raw.employees, SAVINGS_LIMITS.employees),
    weeklyHours: parseNumber(raw.weeklyHours, SAVINGS_LIMITS.weeklyHours),
    savingPercent: parseNumber(raw.savingPercent, SAVINGS_LIMITS.savingPercent),
    monthlyCost: parseNumber(raw.monthlyCost, SAVINGS_LIMITS.monthlyCost),
    hourlyCost: parseNumber(raw.hourlyCost, SAVINGS_LIMITS.hourlyCost),
    hoursPerMonth: parseNumber(raw.hoursPerMonth, SAVINGS_LIMITS.hoursPerMonth),
  };

  let hourlyRate: number | null = null;
  let derivedHourlyRate: number | null = null;

  if (raw.mode === "monthly") {
    const { monthlyCost, hoursPerMonth } = fields;
    if (monthlyCost.value !== null && hoursPerMonth.value !== null) {
      derivedHourlyRate = hourlyRateFromMonthly(monthlyCost.value, hoursPerMonth.value);
      hourlyRate = derivedHourlyRate;
    }
  } else {
    hourlyRate = fields.hourlyCost.value;
  }

  const { employees, weeklyHours, savingPercent } = fields;
  const results =
    employees.value !== null && weeklyHours.value !== null && savingPercent.value !== null && hourlyRate !== null
      ? calculateSavings({
          employees: employees.value,
          weeklyHours: weeklyHours.value,
          savingPercent: savingPercent.value,
          hourlyRate,
        })
      : null;

  return { fields, hourlyRate, derivedHourlyRate, results };
}

/** Error for the cost field that is active in the given mode, if any. */
export function activeCostError(state: CalculatorState, mode: CostMode): FieldError | null {
  if (mode === "monthly") {
    return state.fields.monthlyCost.error ?? state.fields.hoursPerMonth.error;
  }
  return state.fields.hourlyCost.error;
}
