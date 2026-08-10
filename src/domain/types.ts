export const taskStates = [
  "not_ready",
  "ready",
  "in_progress",
  "submitted",
  "completed",
  "blocked",
  "cancelled",
  "waived",
] as const;

export type TaskState = (typeof taskStates)[number];
export type Visibility = "employee" | "admin";
export type ApprovalState =
  "not_required" | "pending" | "approved" | "rejected";
export type CaseStage =
  | "Initiated"
  | "Preboarding"
  | "Day-One Readiness"
  | "First Day"
  | "Enablement"
  | "Role Readiness"
  | "Validation"
  | "Complete";

export interface OnboardingTask {
  id: string;
  key: string;
  title: string;
  category: "HR" | "IT" | "Manager" | "Training" | "Facilities";
  owner: string;
  dueDate: string;
  required: boolean;
  status: TaskState;
  visibility: Visibility;
  dependencies: string[];
  evidence: "not_required" | "missing" | "submitted" | "verified";
  approval: ApprovalState;
  completedBy?: string;
  approvedBy?: string;
  blocker?: {
    type: string;
    explanation: string;
    resolver: string;
    reviewDate: string;
  };
}

export interface AuditEvent {
  id: string;
  occurredAt: string;
  actor: string;
  action: string;
  summary: string;
  mode: "human" | "deterministic" | "simulated";
}

export interface OnboardingCase {
  id: string;
  employee: {
    name: string;
    initials: string;
    role: string;
    department: string;
    location: string;
    manager: string;
    startDate: string;
  };
  stage: CaseStage;
  coordinator: string;
  template: { name: string; version: string };
  tasks: OnboardingTask[];
  finalManagerApproval: boolean;
  finalCoordinatorApproval: boolean;
  audit: AuditEvent[];
  firstDay: { time: string; item: string }[];
  contacts: { name: string; role: string }[];
}

export interface ReadinessResult {
  requiredReadiness: number;
  activityProgress: number;
  complete: boolean;
  blockingReasons: string[];
  overdueCount: number;
  blockedCount: number;
  ruleVersion: "readiness-v1";
}
