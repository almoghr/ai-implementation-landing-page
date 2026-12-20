import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  activeCostError,
  calculateSavings,
  computeCalculatorState,
  hourlyRateFromMonthly,
  parseNumber,
  type CalculatorRawInputs,
} from "./savings.ts";

const base: CalculatorRawInputs = {
  mode: "monthly",
  employees: "10",
  weeklyHours: "5",
  savingPercent: "30",
  monthlyCost: "15000",
  hourlyCost: "100",
  hoursPerMonth: "182",
};

const close = (actual: number, expected: number, tolerance = 1e-6) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `expected ${actual} to be within ${tolerance} of ${expected}`,
  );

describe("calculateSavings formula", () => {
  it("applies employees × weekly hours × (52/12) × saving % / 100", () => {
    const r = calculateSavings({ employees: 10, weeklyHours: 5, savingPercent: 30, hourlyRate: 100 });
    close(r.monthlyHours, 10 * 5 * (52 / 12) * 30 / 100);
    close(r.monthlyHours, 65);
  });

  it("monthly value = monthly hours × hourly rate, annual = monthly × 12", () => {
    const r = calculateSavings({ employees: 10, weeklyHours: 5, savingPercent: 30, hourlyRate: 100 });
    close(r.monthlyValue, 6500);
    close(r.annualValue, 78000);
  });

  it("returns zero hours when the saving percentage is zero", () => {
    const r = calculateSavings({ employees: 10, weeklyHours: 5, savingPercent: 0, hourlyRate: 100 });
    close(r.monthlyHours, 0);
    close(r.annualValue, 0);
  });
});

describe("parseNumber validation", () => {
  const range = { min: 1, max: 100, integer: true } as const;

  it("accepts values inside the range, including surrounding spaces", () => {
    assert.deepEqual(parseNumber(" 42 ", range), { value: 42, error: null });
  });

  it("reports empty input instead of treating it as zero", () => {
    assert.deepEqual(parseNumber("   ", range), { value: null, error: "empty" });
  });

  it("reports non-numeric input", () => {
    assert.deepEqual(parseNumber("abc", range), { value: null, error: "invalid" });
    assert.deepEqual(parseNumber("Infinity", range), { value: null, error: "invalid" });
  });

  it("rejects negative values", () => {
    assert.deepEqual(parseNumber("-5", range), { value: null, error: "negative" });
  });

  it("rejects non-integers where integers are required", () => {
    assert.deepEqual(parseNumber("2.5", range), { value: null, error: "notInteger" });
  });

  it("rejects values outside the slider range", () => {
    assert.deepEqual(parseNumber("0", range), { value: null, error: "outOfRange" });
    assert.deepEqual(parseNumber("101", range), { value: null, error: "outOfRange" });
  });

  it("rejects zero when the field must be positive", () => {
    assert.deepEqual(parseNumber("0", { min: 0, positive: true }), { value: null, error: "zeroHours" });
  });
});

describe("monthly / hourly cost switching", () => {
  it("derives the hourly rate from monthly cost with 182 working hours by default", () => {
    const state = computeCalculatorState(base);
    close(state.derivedHourlyRate!, 15000 / 182);
    close(state.hourlyRate!, 15000 / 182);
  });

  it("uses the working-hours assumption when the owner changes it", () => {
    assert.equal(hourlyRateFromMonthly(15000, 160), 93.75);
    const state = computeCalculatorState({ ...base, hoursPerMonth: "160" });
    close(state.hourlyRate!, 93.75);
  });

  it("uses the hourly cost directly in hourly mode and ignores the monthly input", () => {
    const state = computeCalculatorState({ ...base, mode: "hourly", monthlyCost: "", hoursPerMonth: "" });
    assert.equal(state.hourlyRate, 100);
    assert.equal(state.derivedHourlyRate, null);
    close(state.results!.monthlyValue, 6500);
  });

  it("gives different results in each mode when the two costs differ", () => {
    const monthly = computeCalculatorState(base).results!;
    const hourly = computeCalculatorState({ ...base, mode: "hourly" }).results!;
    assert.notEqual(monthly.monthlyValue.toFixed(2), hourly.monthlyValue.toFixed(2));
    close(monthly.monthlyHours, hourly.monthlyHours); // hours saved do not depend on the cost mode
  });

  it("only reports errors for the cost field active in the current mode", () => {
    const badMonthly = { ...base, monthlyCost: "-1" };
    assert.equal(activeCostError(computeCalculatorState(badMonthly), "monthly"), "negative");
    assert.equal(activeCostError(computeCalculatorState(badMonthly), "hourly"), null);
    assert.equal(computeCalculatorState({ ...base, mode: "hourly", monthlyCost: "-1" }).results !== null, true);
  });
});

describe("invalid inputs produce no results (the UI shows a dash)", () => {
  it("returns null results when employees is empty", () => {
    assert.equal(computeCalculatorState({ ...base, employees: "" }).results, null);
  });

  it("returns null results when the monthly cost is negative", () => {
    const state = computeCalculatorState({ ...base, monthlyCost: "-100" });
    assert.equal(state.results, null);
    assert.equal(state.derivedHourlyRate, null);
  });

  it("returns null results when working hours are zero, instead of dividing by zero", () => {
    const state = computeCalculatorState({ ...base, hoursPerMonth: "0" });
    assert.equal(state.fields.hoursPerMonth.error, "zeroHours");
    assert.equal(state.results, null);
  });

  it("returns null results when the saving percentage is out of range", () => {
    assert.equal(computeCalculatorState({ ...base, savingPercent: "95" }).results, null);
  });

  it("does not turn an invalid cost into a zero-value result", () => {
    const state = computeCalculatorState({ ...base, mode: "hourly", hourlyCost: "abc" });
    assert.equal(state.results, null);
  });

  it("allows a zero cost as a valid input that yields zero value", () => {
    const state = computeCalculatorState({ ...base, mode: "hourly", hourlyCost: "0" });
    assert.equal(state.fields.hourlyCost.error, null);
    close(state.results!.monthlyValue, 0);
    close(state.results!.monthlyHours, 65);
  });
});
