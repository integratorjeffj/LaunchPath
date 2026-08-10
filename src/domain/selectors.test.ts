import { describe, expect, it } from "vitest";
import { onboardingCases } from "./fixtures";
import { selectAdminCases, selectEmployeeCase } from "./selectors";

const now = new Date("2026-08-10T15:00:00Z");

describe("server-side persona selectors", () => {
  it("returns the full operational portfolio to admins", () => {
    expect(selectAdminCases(onboardingCases, now)).toHaveLength(7);
  });

  it("returns only employee-visible tasks and no audit log", () => {
    const selected = selectEmployeeCase(onboardingCases[0], now);
    expect(selected.tasks.length).toBeGreaterThan(0);
    expect(selected.tasks.every((task) => task.visibility === "employee")).toBe(
      true,
    );
    expect(selected.tasks.some((task) => task.key === "laptop")).toBe(false);
    expect(selected.audit).toEqual([]);
  });
});
