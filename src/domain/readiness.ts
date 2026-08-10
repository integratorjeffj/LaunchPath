import type { OnboardingCase, OnboardingTask, ReadinessResult } from "./types";

const terminalStates = new Set<OnboardingTask["status"]>([
  "completed",
  "cancelled",
  "waived",
]);
const resolvedRequiredStates = new Set<OnboardingTask["status"]>([
  "completed",
  "waived",
]);

export function isOverdue(task: OnboardingTask, now: Date): boolean {
  return (
    task.required &&
    !terminalStates.has(task.status) &&
    new Date(`${task.dueDate}T23:59:59Z`) < now
  );
}

export function dependenciesSatisfied(
  task: OnboardingTask,
  tasks: OnboardingTask[],
): boolean {
  return task.dependencies.every((dependencyKey) => {
    const dependency = tasks.find(
      (candidate) => candidate.key === dependencyKey,
    );
    return (
      dependency !== undefined && resolvedRequiredStates.has(dependency.status)
    );
  });
}

export function evaluateReadiness(
  onboardingCase: OnboardingCase,
  now: Date,
): ReadinessResult {
  const required = onboardingCase.tasks.filter((task) => task.required);
  const resolvedRequired = required.filter((task) =>
    resolvedRequiredStates.has(task.status),
  );
  const terminal = onboardingCase.tasks.filter((task) =>
    terminalStates.has(task.status),
  );
  const overdue = required.filter((task) => isOverdue(task, now));
  const blocked = required.filter((task) => task.status === "blocked");
  const pendingApproval = required.filter(
    (task) => task.approval === "pending" || task.approval === "rejected",
  );
  const missingEvidence = required.filter(
    (task) => task.evidence === "missing" || task.evidence === "submitted",
  );

  const blockingReasons = [
    ...blocked.map((task) => `${task.title} is blocked`),
    ...overdue.map((task) => `${task.title} is overdue`),
    ...pendingApproval.map((task) => `${task.title} needs approval`),
    ...missingEvidence.map((task) => `${task.title} needs verified evidence`),
  ];

  if (!onboardingCase.finalManagerApproval)
    blockingReasons.push("Final manager validation is pending");
  if (!onboardingCase.finalCoordinatorApproval)
    blockingReasons.push("Final coordinator validation is pending");

  return {
    requiredReadiness:
      required.length === 0
        ? 100
        : Math.round((resolvedRequired.length / required.length) * 100),
    activityProgress:
      onboardingCase.tasks.length === 0
        ? 100
        : Math.round((terminal.length / onboardingCase.tasks.length) * 100),
    complete:
      required.length === resolvedRequired.length &&
      blockingReasons.length === 0 &&
      onboardingCase.finalManagerApproval &&
      onboardingCase.finalCoordinatorApproval,
    blockingReasons: [...new Set(blockingReasons)],
    overdueCount: overdue.length,
    blockedCount: blocked.length,
    ruleVersion: "readiness-v1",
  };
}

export function assertAcyclic(tasks: OnboardingTask[]): void {
  const graph = new Map(tasks.map((task) => [task.key, task.dependencies]));
  const visiting = new Set<string>();
  const visited = new Set<string>();

  function visit(key: string): void {
    if (visiting.has(key))
      throw new Error(`Dependency cycle detected at ${key}`);
    if (visited.has(key)) return;
    visiting.add(key);
    for (const dependency of graph.get(key) ?? []) {
      if (!graph.has(dependency))
        throw new Error(`Unknown dependency ${dependency}`);
      visit(dependency);
    }
    visiting.delete(key);
    visited.add(key);
  }

  for (const key of graph.keys()) visit(key);
}
