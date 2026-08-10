import { evaluateReadiness } from "./readiness";
import type { AuditEvent, OnboardingCase, OnboardingTask } from "./types";

export interface TaskView extends OnboardingTask {
  overdue: boolean;
  dependencyTitles: string[];
}

export interface CaseView {
  id: string;
  employee: OnboardingCase["employee"];
  stage: OnboardingCase["stage"];
  coordinator: string;
  template: OnboardingCase["template"];
  readiness: ReturnType<typeof evaluateReadiness>;
  tasks: TaskView[];
  audit: AuditEvent[];
  firstDay: OnboardingCase["firstDay"];
  contacts: OnboardingCase["contacts"];
}

export function selectAdminCases(
  cases: OnboardingCase[],
  now: Date,
): CaseView[] {
  return cases.map((item) => ({
    ...item,
    readiness: evaluateReadiness(item, now),
    tasks: item.tasks.map((task) => ({
      ...task,
      overdue:
        task.required &&
        !["completed", "cancelled", "waived"].includes(task.status) &&
        new Date(`${task.dueDate}T23:59:59Z`) < now,
      dependencyTitles: task.dependencies.map(
        (key) =>
          item.tasks.find((candidate) => candidate.key === key)?.title ?? key,
      ),
    })),
  }));
}

export function selectEmployeeCase(item: OnboardingCase, now: Date): CaseView {
  const adminView = selectAdminCases([item], now)[0];
  return {
    ...adminView,
    tasks: adminView.tasks.filter((task) => task.visibility === "employee"),
    audit: [],
    coordinator: item.coordinator,
  };
}
