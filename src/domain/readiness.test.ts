import { describe, expect, it } from "vitest";
import { onboardingCases } from "./fixtures";
import {
  assertAcyclic,
  dependenciesSatisfied,
  evaluateReadiness,
  isOverdue,
} from "./readiness";
import type { OnboardingCase } from "./types";

describe("readiness-v1", () => {
  it("keeps optional work out of required readiness", () => {
    const result = evaluateReadiness(
      onboardingCases[0],
      new Date("2026-08-10T15:00:00Z"),
    );
    expect(result.requiredReadiness).toBe(25);
    expect(result.activityProgress).toBe(33);
    expect(result.complete).toBe(false);
  });

  it("calculates overdue without changing task state", () => {
    const laptop = onboardingCases[0].tasks.find(
      (task) => task.key === "laptop",
    );
    expect(laptop).toBeDefined();
    expect(isOverdue(laptop!, new Date("2026-08-10T15:00:00Z"))).toBe(true);
    expect(laptop?.status).toBe("blocked");
  });

  it("prevents a dependent task from becoming ready", () => {
    const tasks = onboardingCases[0].tasks;
    const mfa = tasks.find((task) => task.key === "mfa");
    expect(dependenciesSatisfied(mfa!, tasks)).toBe(false);
  });

  it("requires final manager and coordinator validation", () => {
    const base = onboardingCases[0];
    const completed: OnboardingCase = {
      ...base,
      tasks: base.tasks.map((task) => ({
        ...task,
        status: task.required ? "completed" : task.status,
        evidence:
          task.required && task.evidence !== "not_required"
            ? "verified"
            : task.evidence,
        approval:
          task.required && task.approval !== "not_required"
            ? "approved"
            : task.approval,
      })),
      finalManagerApproval: false,
      finalCoordinatorApproval: true,
    };
    expect(
      evaluateReadiness(completed, new Date("2026-08-10T15:00:00Z")).complete,
    ).toBe(false);
    completed.finalManagerApproval = true;
    expect(
      evaluateReadiness(completed, new Date("2026-08-10T15:00:00Z")).complete,
    ).toBe(true);
  });
});

describe("template dependency validation", () => {
  it("accepts the fixture graph", () => {
    expect(() => assertAcyclic(onboardingCases[0].tasks)).not.toThrow();
  });

  it("rejects cycles", () => {
    const cyclic = onboardingCases[0].tasks
      .slice(0, 2)
      .map((task, index, tasks) => ({
        ...task,
        dependencies: [tasks[index === 0 ? 1 : 0].key],
      }));
    expect(() => assertAcyclic(cyclic)).toThrow(/cycle/i);
  });
});
