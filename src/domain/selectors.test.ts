import { describe, expect, it } from "vitest";
import { onboardingCases } from "./fixtures";
import {
  buildNotifications,
  searchDemo,
  selectAdminCases,
  selectEmployeeCase,
} from "./selectors";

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

  it("derives search results for people and tasks", () => {
    const cases = selectAdminCases(onboardingCases, now);
    const employee = selectEmployeeCase(onboardingCases[0], now);
    const people = searchDemo("avery", cases, employee, "employee");
    const task = searchDemo("laptop", cases, employee, "admin");
    expect(people.some((result) => result.type === "person")).toBe(true);
    expect(task.some((result) => result.type === "task")).toBe(true);
  });

  it("derives deterministic notifications for each persona", () => {
    const cases = selectAdminCases(onboardingCases, now);
    const employee = selectEmployeeCase(onboardingCases[0], now);
    const adminNotifications = buildNotifications(cases, employee, "admin");
    const employeeNotifications = buildNotifications(
      cases,
      employee,
      "employee",
    );
    expect(adminNotifications.length).toBeGreaterThan(0);
    expect(employeeNotifications.length).toBeGreaterThan(0);
    expect(
      employeeNotifications.some((item) => item.scope === "employee"),
    ).toBe(true);
  });
});
