"use client";

import { useMemo, useState } from "react";
import type { CaseView, TaskView } from "@/domain/selectors";
import type { TaskState } from "@/domain/types";

type ViewMode = "admin" | "employee";
type CaseFilter = "all" | "attention" | "on-track";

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
  const paths: Record<string, React.ReactNode> = {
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
      style={{ "--progress": `${value * 3.6}deg` } as React.CSSProperties}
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

function AppShell({
  view,
  setView,
  children,
}: {
  view: ViewMode;
  setView: (view: ViewMode) => void;
  children: React.ReactNode;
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
        <nav aria-label="Primary navigation">
          <a className="active" href="#overview">
            <Icon name="grid" />
            <span>Overview</span>
          </a>
          <a href="#cases">
            <Icon name="users" />
            <span>Onboarding cases</span>
            <b>7</b>
          </a>
          <a href="#requirements">
            <Icon name="template" />
            <span>Templates</span>
          </a>
          <a href="#audit">
            <Icon name="chart" />
            <span>Insights</span>
          </a>
        </nav>
        <div className="sidebar-spacer" />
        <div className="trust-card">
          <Icon name="shield" />
          <div>
            <strong>Synthetic demo</strong>
            <span>No real employee data</span>
          </div>
        </div>
        <div className="profile">
          <span className="avatar avatar-maya">MC</span>
          <div>
            <strong>Maya Chen</strong>
            <span>Onboarding coordinator</span>
          </div>
          <button aria-label="Open profile menu">•••</button>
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
          <label className="search">
            <Icon name="search" />
            <span className="sr-only">Search</span>
            <input placeholder="Search cases, people, or tasks" />
          </label>
          <div className="topbar-actions">
            <PersonaToggle value={view} onChange={setView} />
            <button className="icon-button" aria-label="Notifications">
              <Icon name="bell" />
              <span className="notification-dot" />
            </button>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}

function AdminDashboard({ cases }: { cases: CaseView[] }) {
  const [selectedId, setSelectedId] = useState(cases[0].id);
  const [filter, setFilter] = useState<CaseFilter>("all");
  const selected = cases.find((item) => item.id === selectedId) ?? cases[0];
  const filteredCases = useMemo(
    () =>
      cases.filter(
        (item) =>
          filter === "all" ||
          (filter === "attention"
            ? item.readiness.blockedCount + item.readiness.overdueCount > 0
            : item.readiness.blockedCount + item.readiness.overdueCount === 0),
      ),
    [cases, filter],
  );
  const attention = cases.filter(
    (item) => item.readiness.blockedCount + item.readiness.overdueCount > 0,
  ).length;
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
            Here’s where every new hire stands—and what needs attention next.
          </p>
        </div>
        <button className="primary-button">
          Start onboarding <Icon name="arrow" size={18} />
        </button>
      </section>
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
            <strong>{attention}</strong>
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
            <div
              className="filter-tabs"
              role="group"
              aria-label="Filter onboarding cases"
            >
              {(["all", "attention", "on-track"] as CaseFilter[]).map(
                (item) => (
                  <button
                    key={item}
                    className={filter === item ? "active" : ""}
                    onClick={() => setFilter(item)}
                    aria-pressed={filter === item}
                  >
                    {item === "all"
                      ? "All"
                      : item === "attention"
                        ? "Needs attention"
                        : "On track"}
                  </button>
                ),
              )}
            </div>
          </div>
          <div className="case-list" role="list">
            {filteredCases.map((item) => (
              <button
                role="listitem"
                key={item.id}
                className={`case-row ${selected.id === item.id ? "selected" : ""}`}
                onClick={() => setSelectedId(item.id)}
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
                      style={{ width: `${item.readiness.requiredReadiness}%` }}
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
                      index === 0 ? "risk-icon blocked" : "risk-icon pending"
                    }
                  >
                    <Icon name={index === 0 ? "alert" : "clock"} size={17} />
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
          <a href="#requirements" className="text-link">
            Review all requirements <Icon name="arrow" size={16} />
          </a>
        </aside>
      </section>

      <section className="case-detail" id="requirements">
        <div className="detail-heading">
          <div className="person-lockup">
            <span className="avatar avatar-am large">AM</span>
            <div>
              <span className="eyebrow">Selected case</span>
              <h2>{selected.employee.name}</h2>
              <p>
                {selected.employee.role} · Starts Aug 12 ·{" "}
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
                <strong>{selected.readiness.activityProgress}%</strong>Activity
                progress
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
                {selected.tasks.filter((task) => task.required).length} required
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
    </main>
  );
}

function EmployeeDashboard({ onboardingCase }: { onboardingCase: CaseView }) {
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
            Hi Avery—everything you need before Wednesday is organized here.
            We’ll unlock each next step when it’s ready.
          </p>
          <div className="hero-meta">
            <span>
              <Icon name="calendar" />
              Wednesday, August 12
            </span>
            <span>
              <Icon name="users" />
              Manager · Jordan Lee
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
            {onboardingCase.tasks.map((task, index) => (
              <article className={`employee-task ${task.status}`} key={task.id}>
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
                    {contact.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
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
              <strong>Something blocking you?</strong>
              <p>Maya can help coordinate the right owner.</p>
              <button>Message coordinator</button>
            </div>
          </section>
        </aside>
      </section>
      <div className="employee-disclosure">
        <Icon name="shield" size={16} />
        <span>
          This is a synthetic portfolio demonstration. The persona switch is not
          a production security boundary.
        </span>
      </div>
    </main>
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
  return (
    <AppShell view={view} setView={setView}>
      {view === "admin" ? (
        <AdminDashboard cases={adminCases} />
      ) : (
        <EmployeeDashboard onboardingCase={employeeCase} />
      )}
    </AppShell>
  );
}
