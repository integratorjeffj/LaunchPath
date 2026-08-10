"use client";

import { useMemo, useRef, useState } from "react";
import type { CSSProperties, ReactNode, RefObject } from "react";
import {
  buildInsights,
  buildNotifications,
  buildTemplates,
  searchDemo,
  type CaseView,
  type InsightCard,
  type NotificationItem,
  type SearchResult,
  type TemplatePreview,
  type TaskView,
} from "@/domain/selectors";
import type { TaskState } from "@/domain/types";

type ViewMode = "admin" | "employee";
type AdminSection = "overview" | "cases" | "templates" | "insights";
type EmployeeSection = "overview" | "tasks" | "first-day" | "support";

const statusLabels: Record<TaskState, string> = {
  not_ready: "Waiting",
  ready: "Ready",
  in_progress: "In progress",
  submitted: "Submitted",
  completed: "Complete",
  blocked: "Blocked",
  cancelled: "Cancelled",
  waived: "Waived",
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    route: (
      <>
        <path d="M5 19c4-1 4-5 7-6s4 2 7 0" />
        <circle cx="5" cy="19" r="2" />
        <circle cx="19" cy="5" r="2" />
        <path d="M19 7c-4 1-4 5-7 6" />
      </>
    ),
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    template: (
      <>
        <path d="M4 4h16v16H4z" />
        <path d="M8 4v16M8 9h12" />
      </>
    ),
    chart: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 16 4-5 4 3 5-7" />
      </>
    ),
    shield: (
      <>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    alert: (
      <>
        <path d="M10.3 2.9 1.8 17a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 2.9a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4M12 17h.01" />
      </>
    ),
    link: (
      <>
        <path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1" />
        <path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    message: (
      <>
        <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </>
    ),
    spark: (
      <>
        <path d="M12 2 9 9 2 12l7 3 3 7 3-7 7-3-7-3z" />
      </>
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m9 15 2-6 6-2-2 6z" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function ProgressRing({
  value,
  label,
  small = false,
}: {
  value: number;
  label: string;
  small?: boolean;
}) {
  return (
    <div
      className={`progress-ring ${small ? "small" : ""}`}
      style={{ "--progress": `${value * 3.6}deg` } as CSSProperties}
      role="img"
      aria-label={`${label}: ${value}%`}
    >
      <div>
        <strong>{value}%</strong>
        {!small && <span>{label}</span>}
      </div>
    </div>
  );
}

function StatusBadge({ task }: { task: TaskView }) {
  const state = task.overdue ? "overdue" : task.status;
  return (
    <span className={`status status-${state}`}>
      <span />
      {task.overdue ? "Overdue" : statusLabels[task.status]}
    </span>
  );
}

function initialsFor(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

function ShellNav({
  view,
  section,
  setSection,
}: {
  view: ViewMode;
  section: AdminSection | EmployeeSection;
  setSection: (section: AdminSection | EmployeeSection) => void;
}) {
  const adminNav = [
    ["overview", "Overview", "grid"],
    ["cases", "Onboarding cases", "users"],
    ["templates", "Templates", "template"],
    ["insights", "Insights", "chart"],
  ] as const;
  const employeeNav = [
    ["overview", "Overview", "grid"],
    ["tasks", "My tasks", "template"],
    ["first-day", "First day", "calendar"],
    ["support", "Help / support", "link"],
  ] as const;
  const nav = view === "admin" ? adminNav : employeeNav;
  return (
    <nav aria-label="Primary navigation">
      {nav.map(([key, label, icon]) => (
        <button
          key={key}
          className={section === key ? "active" : ""}
          onClick={() => setSection(key)}
          aria-pressed={section === key}
        >
          <Icon name={icon} />
          <span>{label}</span>
          {key === "cases" && <b>7</b>}
        </button>
      ))}
    </nav>
  );
}

function SearchPalette({
  query,
  results,
  activeIndex,
  onChoose,
}: {
  query: string;
  results: SearchResult[];
  activeIndex: number;
  onChoose: (result: SearchResult) => void;
}) {
  if (!query.trim()) return null;
  return (
    <div className="search-palette" role="listbox" aria-label="Search results">
      {results.length === 0 ? (
        <div className="search-empty">
          <strong>No results</strong>
          <span>Try a person, task, role, or case name.</span>
        </div>
      ) : (
        results.map((result, index) => (
          <button
            key={result.id}
            role="option"
            aria-selected={index === activeIndex}
            className={index === activeIndex ? "active" : ""}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onChoose(result)}
          >
            <span className={`result-pill ${result.type}`}>{result.type}</span>
            <span className="result-copy">
              <strong>{result.title}</strong>
              <small>{result.subtitle}</small>
            </span>
            <span className="result-helper">{result.helper}</span>
          </button>
        ))
      )}
    </div>
  );
}

function NotificationPopover({
  items,
  onChoose,
  emptyLabel,
}: {
  items: NotificationItem[];
  onChoose: (item: NotificationItem) => void;
  emptyLabel: string;
}) {
  return (
    <div
      className="notification-popover"
      role="dialog"
      aria-label="Notifications"
    >
      <div className="popover-header">
        <strong>Notifications</strong>
        <span>{items.length} items</span>
      </div>
      {items.length === 0 ? (
        <div className="search-empty">
          <strong>All clear</strong>
          <span>{emptyLabel}</span>
        </div>
      ) : (
        items.map((item) => (
          <button key={item.id} onClick={() => onChoose(item)}>
            <span className={`notif-tone ${item.tone}`} />
            <span className="result-copy">
              <strong>{item.title}</strong>
              <small>{item.message}</small>
            </span>
            <span className="result-helper">{item.actionLabel}</span>
          </button>
        ))
      )}
    </div>
  );
}

function ActionModal({
  title,
  body,
  onClose,
}: {
  title: string;
  body: ReactNode;
  onClose: () => void;
}) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="popover-header">
          <strong>{title}</strong>
          <button className="ghost-button" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="modal-body">{body}</div>
      </div>
    </div>
  );
}

function AdminDashboard({
  cases,
  activeCaseId,
  onSelectCase,
  section,
  setSection,
  onOpenTemplate,
  insights,
}: {
  cases: CaseView[];
  activeCaseId: string;
  onSelectCase: (caseId: string) => void;
  section: AdminSection;
  setSection: (section: AdminSection) => void;
  onOpenTemplate: (template: TemplatePreview) => void;
  insights: InsightCard[];
}) {
  const selected = cases.find((item) => item.id === activeCaseId) ?? cases[0];
  const average = Math.round(
    cases.reduce((sum, item) => sum + item.readiness.requiredReadiness, 0) /
      cases.length,
  );
  return (
    <main className="main" id="overview">
      <section className="page-heading">
        <div>
          <span className="eyebrow">Sunday, August 10</span>
          <h1>Good morning, Maya.</h1>
          <p>
            Here’s where every new hire stands and what needs attention next.
          </p>
        </div>
        <button className="primary-button" onClick={() => setSection("cases")}>
          Start onboarding <Icon name="arrow" size={18} />
        </button>
      </section>

      {section === "overview" && (
        <>
          <section className="metric-grid" aria-label="Portfolio summary">
            <article className="metric-card accent">
              <span className="metric-icon">
                <Icon name="users" />
              </span>
              <div>
                <span>Active onboardings</span>
                <strong>
                  {cases.filter((item) => item.stage !== "Complete").length}
                </strong>
                <small>Across 2 departments</small>
              </div>
            </article>
            <article className="metric-card">
              <span className="metric-icon coral">
                <Icon name="alert" />
              </span>
              <div>
                <span>Need attention</span>
                <strong>
                  {
                    cases.filter(
                      (item) =>
                        item.readiness.blockedCount +
                          item.readiness.overdueCount >
                        0,
                    ).length
                  }
                </strong>
                <small>Blocked or overdue</small>
              </div>
            </article>
            <article className="metric-card">
              <span className="metric-icon gold">
                <Icon name="clock" />
              </span>
              <div>
                <span>Starting this week</span>
                <strong>3</strong>
                <small>Next start · Aug 12</small>
              </div>
            </article>
            <article className="metric-card">
              <ProgressRing value={average} label="readiness" small />
              <div>
                <span>Average readiness</span>
                <strong>{average}%</strong>
                <small>Required work only</small>
              </div>
            </article>
          </section>
          <section className="dashboard-grid">
            <div className="panel cases-panel" id="cases">
              <div className="panel-header">
                <div>
                  <h2>Onboarding cases</h2>
                  <p>Required readiness across the active portfolio</p>
                </div>
                <button
                  className="ghost-button"
                  onClick={() => setSection("cases")}
                >
                  Open cases
                </button>
              </div>
              <div className="case-list" role="list">
                {cases.map((item) => (
                  <button
                    role="listitem"
                    key={item.id}
                    className={`case-row ${selected.id === item.id ? "selected" : ""}`}
                    onClick={() => onSelectCase(item.id)}
                  >
                    <span
                      className={`avatar avatar-${item.employee.initials.toLowerCase()}`}
                    >
                      {item.employee.initials}
                    </span>
                    <span className="case-person">
                      <strong>{item.employee.name}</strong>
                      <small>{item.employee.role}</small>
                    </span>
                    <span className="case-stage">
                      <small>Stage</small>
                      <strong>{item.stage}</strong>
                    </span>
                    <span className="mini-progress">
                      <span>
                        <i
                          style={{
                            width: `${item.readiness.requiredReadiness}%`,
                          }}
                        />
                      </span>
                      <b>{item.readiness.requiredReadiness}%</b>
                    </span>
                    <span
                      className={`health ${item.readiness.blockedCount ? "danger" : item.readiness.overdueCount ? "warning" : "good"}`}
                    >
                      {item.readiness.blockedCount
                        ? `${item.readiness.blockedCount} blocked`
                        : item.readiness.overdueCount
                          ? `${item.readiness.overdueCount} overdue`
                          : "On track"}
                    </span>
                    <span className="row-arrow">›</span>
                  </button>
                ))}
              </div>
            </div>
            <aside className="panel attention-panel">
              <div className="panel-header compact">
                <div>
                  <h2>Attention queue</h2>
                  <p>What is holding readiness back</p>
                </div>
                <span className="count-badge">
                  {selected.readiness.blockingReasons.length}
                </span>
              </div>
              <div className="attention-list">
                {selected.readiness.blockingReasons
                  .slice(0, 4)
                  .map((reason, index) => (
                    <div className="attention-item" key={reason}>
                      <span
                        className={
                          index === 0
                            ? "risk-icon blocked"
                            : "risk-icon pending"
                        }
                      >
                        <Icon
                          name={index === 0 ? "alert" : "clock"}
                          size={17}
                        />
                      </span>
                      <div>
                        <strong>{reason}</strong>
                        <span>
                          {index === 0
                            ? "Owner response required"
                            : "Control gate not yet satisfied"}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </aside>
          </section>
          <section className="insight-strip">
            {insights.map((insight) => (
              <article
                key={insight.id}
                className={`insight-card ${insight.tone}`}
              >
                <span>{insight.title}</span>
                <strong>{insight.value}</strong>
                <small>{insight.detail}</small>
              </article>
            ))}
          </section>
        </>
      )}

      {section === "cases" && (
        <section className="case-detail" id="requirements">
          <div className="detail-heading">
            <div className="person-lockup">
              <span
                className={`avatar avatar-${selected.employee.initials.toLowerCase()} large`}
              >
                {selected.employee.initials}
              </span>
              <div>
                <span className="eyebrow">Selected case</span>
                <h2>{selected.employee.name}</h2>
                <p>
                  {selected.employee.role} · Starts{" "}
                  {selected.employee.startDate.slice(5).replace("-", "/")} ·{" "}
                  {selected.employee.location}
                </p>
              </div>
            </div>
            <div className="template-chip">
              <Icon name="template" size={17} />
              <span>
                {selected.template.name}
                <small>Snapshot v{selected.template.version}</small>
              </span>
            </div>
          </div>
          <div className="detail-grid">
            <div className="readiness-card">
              <ProgressRing
                value={selected.readiness.requiredReadiness}
                label="required readiness"
              />
              <div className="metric-pair">
                <span>
                  <strong>{selected.readiness.activityProgress}%</strong>
                  Activity progress
                </span>
                <span>
                  <strong>{selected.readiness.ruleVersion}</strong>Deterministic
                  rule
                </span>
              </div>
              <p>
                <Icon name="shield" size={17} /> Optional work never inflates
                readiness.
              </p>
            </div>
            <div className="task-panel">
              <div className="task-header">
                <div>
                  <h3>Requirements</h3>
                  <p>
                    Dependencies, evidence, and approvals are evaluated
                    separately.
                  </p>
                </div>
                <span>
                  {selected.tasks.filter((task) => task.required).length}{" "}
                  required
                </span>
              </div>
              <div className="task-list">
                {selected.tasks.map((task) => (
                  <div className="task-row" key={task.id}>
                    <span className={`task-state-icon ${task.status}`}>
                      <Icon
                        name={
                          task.status === "completed"
                            ? "check"
                            : task.status === "blocked"
                              ? "alert"
                              : "clock"
                        }
                        size={17}
                      />
                    </span>
                    <div className="task-main">
                      <strong>{task.title}</strong>
                      <span>
                        {task.category} · {task.owner}
                        {task.dependencyTitles.length > 0 && (
                          <> · After {task.dependencyTitles.join(", ")}</>
                        )}
                      </span>
                    </div>
                    <span className="due">
                      <small>Due</small>
                      {task.dueDate.slice(5).replace("-", "/")}
                    </span>
                    <StatusBadge task={task} />
                  </div>
                ))}
              </div>
            </div>
            <div className="audit-panel" id="audit">
              <div className="task-header">
                <div>
                  <h3>Audit timeline</h3>
                  <p>Append-oriented operational history</p>
                </div>
                <span className="mode-chip">Fixture mode</span>
              </div>
              <div className="timeline">
                {selected.audit.map((event) => (
                  <div className="timeline-event" key={event.id}>
                    <span className={`timeline-dot ${event.mode}`} />
                    <div>
                      <strong>{event.summary}</strong>
                      <span>
                        {event.actor} · {event.occurredAt.slice(11, 16)} UTC
                      </span>
                      <code>{event.action}</code>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {section === "templates" && (
        <TemplatesView
          templates={buildTemplates(cases)}
          onOpenTemplate={onOpenTemplate}
        />
      )}

      {section === "insights" && <InsightsView insights={insights} />}
    </main>
  );
}

function TemplatesView({
  templates,
  onOpenTemplate,
}: {
  templates: TemplatePreview[];
  onOpenTemplate: (template: TemplatePreview) => void;
}) {
  return (
    <section className="template-view">
      <div className="page-heading compact">
        <div>
          <span className="eyebrow">Templates</span>
          <h1>Different roles, different onboarding paths.</h1>
          <p>
            These are fixture-backed previews of how LaunchPath can adapt by
            role and location.
          </p>
        </div>
      </div>
      <div className="template-grid">
        {templates.map((template) => (
          <article className="template-card" key={template.id}>
            <div className="template-card-head">
              <span className="metric-icon gold">
                <Icon name="template" />
              </span>
              <div>
                <strong>{template.name}</strong>
                <small>Version {template.version}</small>
              </div>
            </div>
            <p>{template.description}</p>
            <div className="template-stats">
              <span>{template.requirementCount} requirements</span>
              <span>{template.requiredCount} required</span>
              <span>{template.optionalCount} optional</span>
            </div>
            <div className="tag-row">
              {template.categories.map((category) => (
                <span key={category}>{category}</span>
              ))}
            </div>
            <div className="template-footer">
              <small>{template.locationScope}</small>
              <button
                className="ghost-button"
                onClick={() => onOpenTemplate(template)}
              >
                View template
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function InsightsView({ insights }: { insights: InsightCard[] }) {
  return (
    <section className="template-view">
      <div className="page-heading compact">
        <div>
          <span className="eyebrow">Insights</span>
          <h1>What is slowing onboarding down?</h1>
          <p>
            Simple operational signals, all derived from the synthetic
            portfolio.
          </p>
        </div>
      </div>
      <div className="insight-board">
        {insights.map((insight) => (
          <article
            className={`insight-feature ${insight.tone}`}
            key={insight.id}
          >
            <span>{insight.title}</span>
            <strong>{insight.value}</strong>
            <p>{insight.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function EmployeeDashboard({
  onboardingCase,
  section,
  relatedNotifications,
  onOpenTask,
  onOpenMessage,
}: {
  onboardingCase: CaseView;
  section: EmployeeSection;
  relatedNotifications: NotificationItem[];
  onOpenTask: (taskKey?: string) => void;
  onOpenMessage: () => void;
}) {
  const nextTasks = onboardingCase.tasks.filter((task) =>
    ["ready", "in_progress"].includes(task.status),
  );
  return (
    <main className="employee-main">
      <section className="employee-hero">
        <div className="employee-copy">
          <span className="eyebrow light">
            Welcome to Summit & Sage Services
          </span>
          <h1>Your first day starts with a clear path.</h1>
          <p>
            Hi {onboardingCase.employee.name.split(" ")[0]}—everything you need
            before {onboardingCase.employee.startDate.slice(8)} is organized
            here. We’ll unlock each next step when it’s ready.
          </p>
          <div className="hero-meta">
            <span>
              <Icon name="calendar" />
              Wednesday, August 12
            </span>
            <span>
              <Icon name="users" />
              Manager · {onboardingCase.employee.manager}
            </span>
          </div>
        </div>
        <div className="employee-progress">
          <ProgressRing
            value={onboardingCase.readiness.requiredReadiness}
            label="ready"
          />
          <p>Your onboarding readiness</p>
          <small>
            {nextTasks.length} action{nextTasks.length === 1 ? "" : "s"} ready
            for you
          </small>
        </div>
      </section>
      <section className="employee-grid">
        <div className="employee-column">
          {section === "overview" && (
            <div className="employee-stack">
              <div className="employee-section-heading">
                <div>
                  <span className="eyebrow">Your next steps</span>
                  <h2>Keep the momentum going</h2>
                </div>
                <span className="secure-note">
                  <Icon name="shield" size={16} /> Your view only
                </span>
              </div>
              <div className="employee-tasks">
                {onboardingCase.tasks
                  .filter((task) => task.visibility === "employee")
                  .map((task, index) => (
                    <article
                      className={`employee-task ${task.status}`}
                      key={task.id}
                    >
                      <span className="step-number">
                        {task.status === "completed" ? (
                          <Icon name="check" size={18} />
                        ) : (
                          index + 1
                        )}
                      </span>
                      <div>
                        <span className="task-kicker">
                          {task.category} · Due{" "}
                          {task.dueDate.slice(5).replace("-", "/")}
                        </span>
                        <h3>{task.title}</h3>
                        <p>
                          {task.status === "not_ready"
                            ? `This unlocks after ${task.dependencyTitles.join(", ")}.`
                            : task.status === "completed"
                              ? "You’re all set—this requirement is complete."
                              : "Ready when you are. It should take about 5 minutes."}
                        </p>
                      </div>
                      <span className="employee-task-status">
                        {statusLabels[task.status]}
                      </span>
                    </article>
                  ))}
              </div>
            </div>
          )}
          {section === "tasks" && (
            <div className="employee-stack">
              <div className="employee-section-heading">
                <div>
                  <span className="eyebrow">My tasks</span>
                  <h2>What is ready now</h2>
                </div>
              </div>
              <div className="employee-tasks">
                {onboardingCase.tasks
                  .filter((task) => task.visibility === "employee")
                  .map((task, index) => (
                    <article
                      className={`employee-task ${task.status}`}
                      key={task.id}
                    >
                      <span className="step-number">
                        {task.status === "completed" ? (
                          <Icon name="check" size={18} />
                        ) : (
                          index + 1
                        )}
                      </span>
                      <div>
                        <span className="task-kicker">
                          {task.category} · Due{" "}
                          {task.dueDate.slice(5).replace("-", "/")}
                        </span>
                        <h3>{task.title}</h3>
                        <p>
                          {task.status === "not_ready"
                            ? `This unlocks after ${task.dependencyTitles.join(", ")}.`
                            : task.status === "completed"
                              ? "You’re all set—this requirement is complete."
                              : "Ready when you are. It should take about 5 minutes."}
                        </p>
                      </div>
                      <button
                        className="ghost-button"
                        onClick={() => onOpenTask(task.key)}
                      >
                        Focus
                      </button>
                    </article>
                  ))}
              </div>
            </div>
          )}
          {section === "first-day" && (
            <div className="employee-stack">
              <div className="employee-section-heading">
                <div>
                  <span className="eyebrow">First day</span>
                  <h2>Your schedule</h2>
                </div>
              </div>
              <section className="side-card schedule-card">
                <div className="schedule">
                  {onboardingCase.firstDay.map((item) => (
                    <div key={item.time}>
                      <time>{item.time}</time>
                      <span>{item.item}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
          {section === "support" && (
            <div className="employee-stack">
              <div className="employee-section-heading">
                <div>
                  <span className="eyebrow">Help / support</span>
                  <h2>Need a hand?</h2>
                </div>
              </div>
              <section className="help-panel">
                <Icon name="message" />
                <div>
                  <strong>Something blocking you?</strong>
                  <p>
                    Maya can coordinate the right owner, and the notification
                    center keeps the newest items together.
                  </p>
                  <button onClick={onOpenMessage}>Message coordinator</button>
                </div>
              </section>
            </div>
          )}
        </div>
        <aside className="employee-side">
          <section className="side-card schedule-card">
            <div className="card-title">
              <span className="metric-icon gold">
                <Icon name="calendar" />
              </span>
              <div>
                <span className="eyebrow">First day</span>
                <h2>Your schedule</h2>
              </div>
            </div>
            <div className="schedule">
              {onboardingCase.firstDay.map((item) => (
                <div key={item.time}>
                  <time>{item.time}</time>
                  <span>{item.item}</span>
                </div>
              ))}
            </div>
          </section>
          <section className="side-card">
            <div className="card-title">
              <span className="metric-icon">
                <Icon name="users" />
              </span>
              <div>
                <span className="eyebrow">People to know</span>
                <h2>Your support team</h2>
              </div>
            </div>
            <div className="contact-list">
              {onboardingCase.contacts.map((contact) => (
                <div key={contact.name}>
                  <span className="avatar small">
                    {initialsFor(contact.name)}
                  </span>
                  <span>
                    <strong>{contact.name}</strong>
                    <small>{contact.role}</small>
                  </span>
                </div>
              ))}
            </div>
          </section>
          <section className="help-card">
            <Icon name="link" />
            <div>
              <strong>Need to coordinate quickly?</strong>
              <p>Maya can help surface the right owner and context.</p>
              <button onClick={onOpenMessage}>Message coordinator</button>
            </div>
          </section>
          <section className="side-card">
            <div className="card-title">
              <span className="metric-icon coral">
                <Icon name="bell" />
              </span>
              <div>
                <span className="eyebrow">Recent updates</span>
                <h2>What changed</h2>
              </div>
            </div>
            <div className="mini-notifications">
              {relatedNotifications.map((item) => (
                <button key={item.id} onClick={() => onOpenTask(item.taskKey)}>
                  <strong>{item.title}</strong>
                  <small>{item.message}</small>
                </button>
              ))}
            </div>
          </section>
        </aside>
      </section>
    </main>
  );
}

function AppShell({
  view,
  section,
  setView,
  setSection,
  children,
  profileName,
  profileRole,
  profileInitials,
  profileAvatarClass,
  searchTerm,
  setSearchTerm,
  results,
  activeIndex,
  setSearchActiveIndex,
  onChooseSearch,
  notificationCount,
  notificationsOpen,
  setNotificationsOpen,
  notificationItems,
  onChooseNotification,
  searchRef,
}: {
  view: ViewMode;
  section: AdminSection | EmployeeSection;
  setView: (view: ViewMode) => void;
  setSection: (section: AdminSection | EmployeeSection) => void;
  children: React.ReactNode;
  profileName: string;
  profileRole: string;
  profileInitials: string;
  profileAvatarClass: string;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  results: SearchResult[];
  activeIndex: number;
  setSearchActiveIndex: (value: number | ((prev: number) => number)) => void;
  onChooseSearch: (result: SearchResult) => void;
  notificationCount: number;
  notificationsOpen: boolean;
  setNotificationsOpen: (open: boolean) => void;
  notificationItems: NotificationItem[];
  onChooseNotification: (item: NotificationItem) => void;
  searchRef: RefObject<HTMLInputElement | null>;
}) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#top" aria-label="LaunchPath home">
          <span className="brand-mark">
            <Icon name="route" />
          </span>
          <span>
            Launch<span>Path</span>
          </span>
        </a>
        <ShellNav view={view} section={section} setSection={setSection} />
        <div className="sidebar-spacer" />
        <div className="trust-card">
          <Icon name="shield" />
          <div>
            <strong>Synthetic demo</strong>
            <span>No real employee data</span>
          </div>
        </div>
        <div className="profile">
          <span className={`avatar ${profileAvatarClass}`}>
            {profileInitials}
          </span>
          <div>
            <strong>{profileName}</strong>
            <span>{profileRole}</span>
          </div>
        </div>
      </aside>
      <div className="workspace" id="top">
        <header className="topbar">
          <div className="mobile-brand">
            <span className="brand-mark">
              <Icon name="route" />
            </span>
            <strong>LaunchPath</strong>
          </div>
          <div className="search-shell">
            <label className="search">
              <Icon name="search" />
              <span className="sr-only">Search</span>
              <input
                ref={searchRef}
                placeholder="Search cases, people, or tasks"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                onKeyDown={(event) => {
                  if (!results.length) return;
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setSearchActiveIndex(
                      (index) => (index + 1) % results.length,
                    );
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setSearchActiveIndex(
                      (index) => (index - 1 + results.length) % results.length,
                    );
                  } else if (event.key === "Enter") {
                    event.preventDefault();
                    onChooseSearch(results[activeIndex] ?? results[0]);
                  } else if (event.key === "Escape") {
                    setSearchTerm("");
                  }
                }}
              />
            </label>
            <SearchPalette
              query={searchTerm}
              results={results}
              activeIndex={activeIndex}
              onChoose={onChooseSearch}
            />
          </div>
          <div className="topbar-actions">
            <PersonaToggle value={view} onChange={setView} />
            <button
              className="icon-button"
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              onClick={() => setNotificationsOpen(!notificationsOpen)}
            >
              <Icon name="bell" />
              {notificationCount > 0 && (
                <span className="notification-badge">{notificationCount}</span>
              )}
            </button>
            {notificationsOpen && (
              <NotificationPopover
                items={notificationItems}
                onChoose={onChooseNotification}
                emptyLabel="Nothing needs attention right now."
              />
            )}
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}

function PersonaToggle({
  value,
  onChange,
}: {
  value: ViewMode;
  onChange: (view: ViewMode) => void;
}) {
  return (
    <div className="persona-control" aria-label="Demo persona" role="group">
      <span className="demo-label">Demo persona</span>
      <button
        className={value === "admin" ? "active" : ""}
        onClick={() => onChange("admin")}
        aria-pressed={value === "admin"}
      >
        Admin
      </button>
      <button
        className={value === "employee" ? "active" : ""}
        onClick={() => onChange("employee")}
        aria-pressed={value === "employee"}
      >
        Employee
      </button>
    </div>
  );
}

export function LaunchPathDashboard({
  adminCases,
  employeeCase,
}: {
  adminCases: CaseView[];
  employeeCase: CaseView;
}) {
  const [view, setView] = useState<ViewMode>("admin");
  const [adminSection, setAdminSection] = useState<AdminSection>("overview");
  const [employeeSection, setEmployeeSection] =
    useState<EmployeeSection>("overview");
  const [activeCaseId, setActiveCaseId] = useState(adminCases[0].id);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchActiveIndex, setSearchActiveIndex] = useState(0);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [templatePreview, setTemplatePreview] =
    useState<TemplatePreview | null>(null);
  const [messageOpen, setMessageOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const activeCase = useMemo(
    () =>
      view === "admin"
        ? (adminCases.find((item) => item.id === activeCaseId) ?? adminCases[0])
        : employeeCase,
    [adminCases, activeCaseId, employeeCase, view],
  );
  const searchResults = useMemo(
    () => searchDemo(searchTerm, adminCases, employeeCase, view),
    [adminCases, employeeCase, searchTerm, view],
  );
  const notifications = useMemo(
    () => buildNotifications(adminCases, employeeCase, view),
    [adminCases, employeeCase, view],
  );
  const insights = useMemo(() => buildInsights(adminCases), [adminCases]);

  function selectCase(caseId: string) {
    setView("admin");
    setActiveCaseId(caseId);
    setAdminSection("cases");
    setNotificationsOpen(false);
    setSearchTerm("");
  }

  function chooseSearch(result: SearchResult) {
    if (
      result.type === "task" &&
      view === "employee" &&
      result.caseId === employeeCase.id
    ) {
      setEmployeeSection("tasks");
    } else {
      selectCase(result.caseId);
      if (result.type === "person" && result.caseId === employeeCase.id) {
        setView("employee");
        setEmployeeSection("overview");
      }
    }
    setSearchTerm("");
    setSearchActiveIndex(0);
  }

  function chooseNotification(item: NotificationItem) {
    if (item.scope === "employee") {
      setView("employee");
      setEmployeeSection("tasks");
    } else {
      selectCase(item.caseId);
    }
    setNotificationsOpen(false);
  }

  const profileName =
    view === "admin" ? "Maya Chen" : employeeCase.employee.name;
  const profileRole =
    view === "admin" ? "Onboarding Coordinator" : employeeCase.employee.role;
  const profileInitials =
    view === "admin" ? "MC" : employeeCase.employee.initials;
  const profileAvatarClass =
    view === "admin"
      ? "avatar-maya"
      : `avatar-${employeeCase.employee.initials.toLowerCase()}`;

  const section = view === "admin" ? adminSection : employeeSection;

  return (
    <AppShell
      view={view}
      section={section}
      setView={(next) => {
        setView(next);
        setNotificationsOpen(false);
        setSearchTerm("");
      }}
      setSection={(next) => {
        if (view === "admin") setAdminSection(next as AdminSection);
        else setEmployeeSection(next as EmployeeSection);
      }}
      profileName={profileName}
      profileRole={profileRole}
      profileInitials={profileInitials}
      profileAvatarClass={profileAvatarClass}
      searchTerm={searchTerm}
      setSearchTerm={(value) => {
        setSearchTerm(value);
        setSearchActiveIndex(0);
      }}
      results={searchResults}
      activeIndex={searchActiveIndex}
      setSearchActiveIndex={setSearchActiveIndex}
      onChooseSearch={chooseSearch}
      notificationCount={notifications.length}
      notificationsOpen={notificationsOpen}
      setNotificationsOpen={setNotificationsOpen}
      notificationItems={notifications}
      onChooseNotification={chooseNotification}
      searchRef={searchRef}
    >
      {view === "admin" ? (
        <AdminDashboard
          cases={adminCases}
          activeCaseId={activeCase.id}
          onSelectCase={setActiveCaseId}
          section={adminSection}
          setSection={setAdminSection}
          onOpenTemplate={(template) => setTemplatePreview(template)}
          insights={insights}
        />
      ) : (
        <EmployeeDashboard
          onboardingCase={employeeCase}
          section={employeeSection}
          relatedNotifications={notifications}
          onOpenTask={(taskKey) => {
            setEmployeeSection("tasks");
            if (taskKey) setSearchTerm(taskKey);
          }}
          onOpenMessage={() => setMessageOpen(true)}
        />
      )}
      {templatePreview && (
        <ActionModal
          title={templatePreview.name}
          onClose={() => setTemplatePreview(null)}
          body={
            <div className="preview-body">
              <p>{templatePreview.description}</p>
              <div className="preview-grid">
                <span>
                  <strong>Version</strong>
                  {templatePreview.version}
                </span>
                <span>
                  <strong>Requirements</strong>
                  {templatePreview.requirementCount}
                </span>
                <span>
                  <strong>Required</strong>
                  {templatePreview.requiredCount}
                </span>
                <span>
                  <strong>Optional</strong>
                  {templatePreview.optionalCount}
                </span>
              </div>
              <ol className="preview-sequence">
                {templatePreview.sequence.map((step) => (
                  <li key={step.title}>
                    <strong>{step.title}</strong>
                    <span>{step.owner}</span>
                    {step.dependency && (
                      <small>Depends on {step.dependency}</small>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          }
        />
      )}
      {messageOpen && (
        <ActionModal
          title="Message coordinator"
          onClose={() => setMessageOpen(false)}
          body={
            <div className="preview-body">
              <p>
                This is a demo-safe interaction only. It surfaces the support
                loop without sending real messages.
              </p>
              <button
                className="primary-button"
                onClick={() => setMessageOpen(false)}
              >
                Got it
              </button>
            </div>
          }
        />
      )}
    </AppShell>
  );
}
