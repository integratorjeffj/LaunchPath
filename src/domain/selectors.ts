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

export interface SearchResult {
  id: string;
  type: "person" | "case" | "task";
  title: string;
  subtitle: string;
  helper: string;
  caseId: string;
  employeeName: string;
  taskKey?: string;
}

export interface NotificationItem {
  id: string;
  scope: "admin" | "employee";
  title: string;
  message: string;
  tone: "alert" | "warn" | "info" | "success";
  caseId: string;
  employeeName: string;
  taskKey?: string;
  actionLabel: string;
}

export interface TemplatePreview {
  id: string;
  name: string;
  version: string;
  description: string;
  requirementCount: number;
  categories: string[];
  requiredCount: number;
  optionalCount: number;
  locationScope: string;
  sequence: { title: string; owner: string; dependency?: string }[];
}

export interface InsightCard {
  id: string;
  title: string;
  value: string;
  detail: string;
  tone: "neutral" | "alert" | "success" | "accent";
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

function isEmployeeVisible(task: OnboardingTask) {
  return task.visibility === "employee";
}

export function searchDemo(
  query: string,
  cases: CaseView[],
  employeeCase: CaseView,
  mode: "admin" | "employee",
): SearchResult[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  const results: SearchResult[] = [];
  for (const item of cases) {
    const person = [
      item.employee.name,
      item.employee.role,
      item.employee.department,
      item.template.name,
    ]
      .join(" ")
      .toLowerCase();
    if (person.includes(normalized)) {
      results.push({
        id: `person-${item.id}`,
        type: "person",
        title: item.employee.name,
        subtitle: `${item.employee.role} · ${item.employee.department}`,
        helper: `Case ${item.stage} · ${item.readiness.requiredReadiness}% ready`,
        caseId: item.id,
        employeeName: item.employee.name,
      });
    }
    for (const task of item.tasks) {
      const searchable = [
        task.title,
        task.category,
        task.owner,
        task.status,
        ...task.dependencyTitles,
      ]
        .join(" ")
        .toLowerCase();
      if (searchable.includes(normalized)) {
        results.push({
          id: `task-${task.id}`,
          type: "task",
          title: task.title,
          subtitle: `${task.category} · ${task.owner}`,
          helper: `${task.overdue ? "Overdue" : "Status"} · ${task.status}`,
          caseId: item.id,
          employeeName: item.employee.name,
          taskKey: task.key,
        });
      }
    }
  }
  const currentEmployee = employeeCase.employee.name.toLowerCase();
  if (mode === "employee" && currentEmployee.includes(normalized)) {
    results.unshift({
      id: `employee-${employeeCase.id}`,
      type: "person",
      title: employeeCase.employee.name,
      subtitle: employeeCase.employee.role,
      helper: "Your current view",
      caseId: employeeCase.id,
      employeeName: employeeCase.employee.name,
    });
  }
  const deduped = new Map<string, SearchResult>();
  for (const result of results) {
    if (!deduped.has(result.id)) deduped.set(result.id, result);
  }
  return Array.from(deduped.values()).slice(0, 8);
}

export function buildNotifications(
  cases: CaseView[],
  employeeCase: CaseView,
  mode: "admin" | "employee",
): NotificationItem[] {
  if (mode === "admin") {
    const items: NotificationItem[] = [];
    for (const item of cases) {
      const blocked = item.tasks.find((task) => task.status === "blocked");
      if (blocked) {
        items.push({
          id: `blocked-${item.id}`,
          scope: "admin",
          title: `${item.employee.name} has a blocked requirement`,
          message: `${blocked.title} is blocked by ${blocked.blocker?.type ?? "a dependency"}.`,
          tone: "alert",
          caseId: item.id,
          employeeName: item.employee.name,
          taskKey: blocked.key,
          actionLabel: "Review block",
        });
      }
      const overdue = item.tasks.find((task) => task.overdue);
      if (overdue) {
        items.push({
          id: `overdue-${item.id}`,
          scope: "admin",
          title: `${item.employee.name} has overdue work`,
          message: `${overdue.title} is past due and still needs attention.`,
          tone: "warn",
          caseId: item.id,
          employeeName: item.employee.name,
          taskKey: overdue.key,
          actionLabel: "Open task",
        });
      }
      const approval = item.tasks.find(
        (task) => task.approval === "pending" || task.status === "submitted",
      );
      if (approval) {
        items.push({
          id: `approval-${item.id}`,
          scope: "admin",
          title: `${approval.title} needs owner action`,
          message: `${approval.owner} has a request ready for review.`,
          tone: "info",
          caseId: item.id,
          employeeName: item.employee.name,
          taskKey: approval.key,
          actionLabel: "Review approval",
        });
      }
    }
    return items.slice(0, 5);
  }
  const items: NotificationItem[] = [];
  const ready = employeeCase.tasks.find(
    (task) => isEmployeeVisible(task) && task.status === "ready",
  );
  if (ready) {
    items.push({
      id: `ready-${employeeCase.id}`,
      scope: "employee",
      title: `${ready.title} is ready`,
      message: "You can complete this step now from your task list.",
      tone: "success",
      caseId: employeeCase.id,
      employeeName: employeeCase.employee.name,
      taskKey: ready.key,
      actionLabel: "Open task",
    });
  }
  const unlocked = employeeCase.tasks.find(
    (task) => isEmployeeVisible(task) && task.status === "not_ready",
  );
  if (unlocked) {
    items.push({
      id: `unlock-${employeeCase.id}`,
      scope: "employee",
      title: `${unlocked.title} unlocks next`,
      message: `It becomes available after ${unlocked.dependencyTitles.join(", ")}.`,
      tone: "info",
      caseId: employeeCase.id,
      employeeName: employeeCase.employee.name,
      taskKey: unlocked.key,
      actionLabel: "See dependency",
    });
  }
  const completed = employeeCase.tasks.find(
    (task) => isEmployeeVisible(task) && task.status === "completed",
  );
  if (completed) {
    items.push({
      id: `done-${employeeCase.id}`,
      scope: "employee",
      title: `${completed.title} is complete`,
      message: "That step is already reflected in your readiness progress.",
      tone: "success",
      caseId: employeeCase.id,
      employeeName: employeeCase.employee.name,
      taskKey: completed.key,
      actionLabel: "Review progress",
    });
  }
  return items.slice(0, 4);
}

export function buildTemplates(cases: CaseView[]): TemplatePreview[] {
  const roles = new Map<string, CaseView[]>();
  for (const item of cases) {
    const bucket = roles.get(item.employee.role) ?? [];
    bucket.push(item);
    roles.set(item.employee.role, bucket);
  }
  return Array.from(roles.entries())
    .slice(0, 3)
    .map(([role, items], index) => {
      const sample = items[0];
      const requiredTasks = sample.tasks.filter((task) => task.required);
      return {
        id: `template-${index}`,
        name: role,
        version: sample.template.version,
        description: `Fixture-backed onboarding pattern for ${sample.employee.department.toLowerCase()}.`,
        requirementCount: sample.tasks.length,
        categories: Array.from(
          new Set(sample.tasks.map((task) => task.category)),
        ),
        requiredCount: requiredTasks.length,
        optionalCount: sample.tasks.length - requiredTasks.length,
        locationScope: `${sample.employee.department} · ${sample.employee.location}`,
        sequence: sample.tasks.slice(0, 4).map((task, taskIndex) => ({
          title: task.title,
          owner: task.owner,
          dependency:
            taskIndex > 0 ? sample.tasks[taskIndex - 1]?.title : undefined,
        })),
      };
    });
}

export function buildInsights(cases: CaseView[]): InsightCard[] {
  const total = cases.length || 1;
  const blocked = cases.filter(
    (item) => item.readiness.blockedCount > 0,
  ).length;
  const overdue = cases.filter(
    (item) => item.readiness.overdueCount > 0,
  ).length;
  const avgReadiness = Math.round(
    cases.reduce((sum, item) => sum + item.readiness.requiredReadiness, 0) /
      total,
  );
  const byRole = new Map<string, number>();
  for (const item of cases) {
    byRole.set(item.employee.role, (byRole.get(item.employee.role) ?? 0) + 1);
  }
  const bottleneckRole = Array.from(byRole.entries()).sort(
    (a, b) => b[1] - a[1],
  )[0];
  return [
    {
      id: "readiness",
      title: "Average readiness",
      value: `${avgReadiness}%`,
      detail: "Required work only, deterministic and reproducible.",
      tone: "success",
    },
    {
      id: "blocked",
      title: "Cases needing attention",
      value: `${blocked + overdue}`,
      detail: `${blocked} blocked · ${overdue} overdue across the portfolio.`,
      tone: blocked + overdue > 0 ? "alert" : "neutral",
    },
    {
      id: "bottleneck",
      title: "Common bottleneck",
      value: bottleneckRole ? bottleneckRole[0] : "N/A",
      detail: "Most represented role in this fixture set.",
      tone: "accent",
    },
    {
      id: "complete",
      title: "Complete cases",
      value: `${cases.filter((item) => item.readiness.complete).length}`,
      detail: "Cases that have crossed all readiness gates.",
      tone: "success",
    },
  ];
}
