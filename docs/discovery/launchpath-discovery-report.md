# LaunchPath Discovery Report

**Research date:** 2026-08-10  
**Phase:** Product discovery only — no application implementation  
**Decision:** **Build a narrowed portfolio MVP as an onboarding orchestration and control layer**

> This report uses public product information and primary platform documentation. It does not claim private API access, legal compliance, production readiness, or measured business outcomes. Source IDs refer to the companion [source register](source-register.md). All demonstration people and organizations must be synthetic.

## 1. Executive Summary

LaunchPath survives discovery, but not as another HRIS. The market already contains capable systems for employee records and forms, employee-experience journeys, identity lifecycle automation, IT service delivery, task checklists, approvals, and learning. The persistent gap is the cross-functional control surface between those systems: who owes what, what is blocked, which authorization is missing, what evidence exists, and whether the defined conditions for readiness are actually satisfied [S01–S12].

The recommended product thesis is:

> **LaunchPath is an onboarding orchestration and assurance layer that turns an accepted candidate into a verifiably ready employee without pretending to replace the systems that own HR, payroll, identity, training, or service-management records.**

LaunchPath should store the onboarding case, workflow snapshot, task state, approvals, evidence references, exceptions, and audit history. It should reference or synchronize authoritative facts from systems of record; it should not become the canonical store for tax data, payroll elections, benefits, credentials, or identity entitlements.

The portfolio MVP should demonstrate one synthetic company, 6–8 synthetic onboarding cases, three composable role templates, two interfaces, dependency-aware tasks, explicit approvals, exception handling, deterministic completion, and an append-only audit timeline. A small Microsoft Graph calendar integration is recommended: with explicit delegated consent, create or update a synthetic first-day calendar event. This demonstrates OAuth, least privilege, idempotency, external identifiers, failure handling, and audit without giving a portfolio application tenant-wide identity-provisioning authority [S17–S19]. User creation and license assignment should remain simulated adapter actions because those operations require powerful permissions and operational controls [S20–S21].

### Discovery decision

| Choice                    | Decision                                              |
| ------------------------- | ----------------------------------------------------- |
| Build as broadly proposed | No                                                    |
| Narrow                    | **Yes**                                               |
| Reposition                | **Yes — orchestration and assurance layer, not HRIS** |
| Combine with another idea | Not required; integrations are part of the thesis     |
| Abandon                   | No                                                    |

Proceed only after five workflow interviews confirm that SMB onboarding owners experience cross-functional visibility and accountability failures that their current HRIS/checklists do not resolve.

## 2. Business Problem

An accepted offer creates a deadline, not readiness. HR, IT, facilities, payroll, managers, training owners, and the employee each perform work in different systems and on different schedules. A first day can arrive while a laptop is unassigned, MFA enrollment is impossible, required documents are missing, or a manager has not defined first-week goals.

The operational problem is a missing shared control loop:

```text
accepted candidate
  → instantiate the right requirements
  → authorize and sequence work
  → collect evidence and resolve exceptions
  → validate readiness
  → close with an auditable result
```

Email and spreadsheets make work visible only to their owners. HRIS onboarding usually excels at employee data, documents, and HR-owned tasks; identity products excel at joiner/mover/leaver access; ITSM excels at fulfillment cases; LMS products own course delivery; general task tools provide flexible checklists. The failure occurs at handoffs and at the question “is this person ready under our defined standard?”

### System of record versus orchestration layer

| Concern                                   | Authoritative owner | LaunchPath responsibility                                      |
| ----------------------------------------- | ------------------- | -------------------------------------------------------------- |
| Legal name, employment status, start date | HRIS                | Hold minimum cached/reference data and detect relevant changes |
| Tax, payroll, benefits                    | Payroll/HRIS        | Track completion state or link; do not store election contents |
| User account and group membership         | Identity provider   | Request, observe, and record evidence/exception state          |
| Tickets and fulfillment details           | ITSM/PSA            | Link external work and normalize status where feasible         |
| Course content and scores                 | LMS                 | Track assigned requirement and verified completion reference   |
| Onboarding readiness                      | **LaunchPath**      | Calculate from a versioned case requirement snapshot           |
| Audit of LaunchPath decisions/actions     | **LaunchPath**      | Append immutable event records and external correlation IDs    |

LaunchPath should be a **system of orchestration and assurance**, not a master employee database.

## 3. Market Landscape

| Category                          | Representatives                         | What they do well                                                                                                                  | Typical gap relative to LaunchPath                                                                                              |
| --------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| HRIS/HCM onboarding               | BambooHR, Workday, Rippling             | Employee record continuity, forms, signatures, HR tasks, personalized plans; Rippling also connects identity and devices [S01–S04] | Cross-system detail may remain suite-dependent; replacing an installed HRIS is expensive and unnecessary                        |
| Employee experience/orchestration | Enboarder                               | Personalized cross-functional journeys and guidance above HR/IT stacks [S05]                                                       | Closest conceptual competitor; enterprise positioning validates the category and argues for a narrow SMB/portfolio scope        |
| HR service delivery/ITSM          | ServiceNow Lifecycle Events             | Cases, activities across departments, fulfillment, service catalogs [S06]                                                          | Powerful but implementation-heavy; employee readiness may be one configured process among many                                  |
| Identity lifecycle                | Microsoft Entra Lifecycle Workflows     | Joiner/mover/leaver rules, scheduled tasks, access packages, licenses, reporting [S07–S09]                                         | Owns identity lifecycle, not the full human, facilities, training, and manager experience; licensing/admin prerequisites apply  |
| Workflow automation               | Power Automate                          | Connectors, triggers, human approvals, sequential approval patterns [S10]                                                          | Flexible plumbing rather than a purpose-built readiness model; governance and maintainability depend on implementation          |
| Checklist/task systems            | Asana, monday.com                       | Templates, owners, due dates, custom fields, cross-team visibility [S11]                                                           | Easy to start, but controls, evidence, sensitive-field permissions, readiness rules, and audit semantics are not the core model |
| LMS/training                      | TalentLMS and HR-suite learning modules | Course assignment, content delivery, completion and assessment [S12]                                                               | Own training evidence, not end-to-end operational readiness                                                                     |

### Handoff failure patterns

- HR marks the hire complete before IT has a stable identity or approved access profile.
- IT receives a ticket without location, manager, employment type, equipment standard, or application entitlements.
- A manager assumes HR owns orientation while HR assumes the manager owns role clarity.
- A checklist says “account created” but lacks the approver, external account ID, verification result, or exception.
- Training is completed in an LMS but not reconciled to the onboarding case.
- A changed start date does not recalculate due dates or reschedule downstream work.
- Completion is declared by a person despite unresolved required work.

### Competitive conclusion

LaunchPath should not compete on payroll, benefits, e-signature, course delivery, device management, or directory administration. It should compete on **case visibility, cross-functional accountability, dependency and approval controls, evidence, exception handling, and deterministic readiness**. Enboarder and ServiceNow prove that orchestration is a real product category; LaunchPath’s portfolio differentiation is an understandable SMB control model with explicit system boundaries.

## 4. Primary Users

### Recommended primary organization

A 30–300 employee organization with Microsoft 365, a basic HR/payroll product, an IT provider or small internal IT team, and onboarding managed through email, spreadsheets, tickets, and manager memory. This segment has enough cross-functional complexity to need orchestration but may not justify an enterprise HR service-delivery platform.

### Personas and jobs

| User                   | Primary job in LaunchPath                                 | Needs                                                           |
| ---------------------- | --------------------------------------------------------- | --------------------------------------------------------------- |
| Onboarding coordinator | Own the case from initiation through closure              | Portfolio view, exceptions, escalation, template choice, audit  |
| HR                     | Establish employment facts and HR requirements            | Sensitive-data boundaries, documents/status, approvals          |
| Hiring manager         | Define role readiness and validate outcome                | Clear asks, first-week plan, approval, team visibility          |
| IT administrator/MSP   | Fulfill accounts, equipment, and access                   | Complete specifications, dependencies, evidence, external links |
| Department manager     | Supply department requirements                            | Template modules, assignments, validation                       |
| Payroll/benefits       | Confirm enrollment milestones                             | Minimal necessary data and restricted visibility                |
| Facilities             | Fulfill physical access/equipment                         | Location and due-date context without unnecessary PII           |
| Employee               | Complete only assigned actions and understand the journey | Simple next step, helpful context, progress, contacts           |
| Executive/auditor      | Inspect health, control performance, and exceptions       | Aggregate trends and read-only history, not broad PII           |

The demo must visibly offer **Admin View | Employee View**, but that switch is a presentation affordance. In production, server-side authorization and separate response shapes must enforce each persona’s access.

## 5. Role/Permission Matrix

Legend: **A** allowed, **S** allowed within assigned/scope, **O** own employee record/tasks only, **R** read-only, **—** denied. “Sensitive” means HR documents, payroll-related state, emergency/contact data, or other field-classified PII—not a single blanket flag.

| Role                   |              View cases | Create case |       Assign |               Complete |                      Approve |        Reopen |                          Edit case/template |        Cancel |                     Sensitive data |
| ---------------------- | ----------------------: | ----------: | -----------: | ---------------------: | ---------------------------: | ------------: | ------------------------------------------: | ------------: | ---------------------------------: |
| Employee               |                       O |           — |            — |                      O |           O acknowledgements |             — |                    O limited profile fields |             — |                      O field-level |
| HR                     |                       S |           A |            S |                      S |                   S HR gates |             S | S HR fields; no published template mutation |             S |                 S by field/purpose |
| Hiring manager         |          Direct reports |           — | S team tasks |                      S |              S manager gates |       Request |                          S goals/role tasks |       Request |                            Minimal |
| IT administrator       |           S IT-relevant |           — |         S IT |                      S | S access gates if designated |       Request |                            S IT task fields |             — |            No HR document contents |
| Department manager     |            S department |           — | S department |                      S |             S readiness gate |       Request |                     Draft department module |             — |                            Minimal |
| Payroll                |   S payroll task subset |           — |            — |                      S |       S payroll verification |       Request |                       S payroll status only |             — |                     S payroll-only |
| Facilities             |     S facilities subset |           — | S facilities |                      S |                If designated |       Request |                         S facilities fields |             — |                            Minimal |
| Onboarding coordinator |           A operational |           A |            A |                      S |        Only designated gates | A with reason |        A cases; publish templates by policy | A with reason | Metadata unless separately granted |
| Executive/auditor      |       R aggregate/audit |           — |            — |                      — |                            — |             — |                                           — |             — |                Masked/need-to-know |
| System integration     | Explicit resource scope |      System |       System | System evidence/status |                            — |             — |                    Restricted mapped fields |             — |              Minimum mapped fields |

### Permission rules

1. Authorization is evaluated server-side for action, object, field, relationship, and tenant; UI hiding is not a control [S14–S16].
2. Completing a task and approving its result are different permissions. A task that requires separation of duties cannot be approved by its completer.
3. Reopen, cancel, waive, reassign, change due date, and replace evidence require a reason and an audit event.
4. Published templates are versioned and immutable. Editors create a new draft/version; existing cases retain their instantiated snapshot.
5. Integrations receive narrowly scoped service identities and cannot inherit a human administrator’s blanket privileges.

## 6. Onboarding Lifecycle

The sample lifecycle in the brief is directionally correct but mixes time periods with validation states. Use the following case stages:

| Stage                | Entry condition                                                   | Exit gate                                                                       |
| -------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 1. Initiated         | Accepted candidate plus minimum facts and responsible coordinator | Template and start date validated; case activated                               |
| 2. Preboarding       | Case activated                                                    | Required pre-hire documents/acknowledgements complete or approved exception     |
| 3. Day-One Readiness | Provisioning and logistics underway                               | All required day-one access, equipment, schedule, and owner confirmations ready |
| 4. First Day         | Start date reached                                                | First-day employee and manager actions complete                                 |
| 5. Enablement        | Initial training and job-system access active                     | Required learning/access evidence accepted                                      |
| 6. Role Readiness    | Employee performs supervised role activities                      | Competency and manager-defined objectives satisfied                             |
| 7. Validation        | All required tasks resolved; final gates open                     | Manager and coordinator validations recorded                                    |
| 8. Complete          | Readiness calculation passes                                      | Terminal; reopen only with authorization/reason                                 |

Terminal alternatives are **Cancelled** (hire withdrawn or erroneous case) and **Closed with approved exceptions** (only when every unresolved requirement has a valid, unexpired waiver). Stage is calculated from gates where possible, not freely selected.

The timeline and lifecycle are related but distinct. “Week 1,” “Day 30,” and “Day 90” are milestones/due-date anchors inside Enablement and Role Readiness; they should not be hard-coded universal stages.

## 7. Workflow Model

### Task definition

Every instantiated task contains:

- category and requirement type;
- accountable owner (one person or resolvable role queue) plus optional contributors;
- status: `not_ready`, `ready`, `in_progress`, `submitted`, `completed`, `blocked`, `cancelled`, or `waived`;
- due date derived from an anchor such as acceptance date or start date;
- required/optional classification and completion rule;
- zero or more dependency predicates;
- evidence requirement and verification method;
- zero or more approval steps;
- escalation policy and visibility classification;
- source template/version and immutable case snapshot.

### State behavior

- A task is `not_ready` while prerequisite predicates are false.
- It becomes `ready` when dependencies pass; the system records the transition and notifies the owner.
- `blocked` is an explicit operational state with blocker type, explanation, responsible resolver, review date, and optional external reference.
- “Overdue” is a calculated flag (`now > due_at` and not terminal), not a terminal status. An overdue task remains actionable and triggers escalation.
- `submitted` means evidence awaits validation or approval; it does not count as complete.
- `completed` requires its completion rule to pass. A task with required approval is not complete until approval succeeds.
- `waived` requires an authorized exception with reason, approver, scope, expiry/review date, and compensating control where applicable.

### Dependency semantics

The MVP should support simple all-of dependencies only: task B becomes ready when all referenced tasks are completed or validly waived. Avoid arbitrary expression builders initially. Detect dependency cycles when templates are published and cases are instantiated.

### Deterministic completion

```text
case_complete =
  every required task is completed or covered by a valid approved exception
  AND every mandatory approval gate is approved
  AND no required task is blocked, overdue, submitted, or in progress
  AND final manager validation is approved
  AND final coordinator validation is approved
```

Optional tasks affect displayed activity progress but not required-readiness. Show both metrics:

- **Required readiness:** resolved required requirements / total required requirements.
- **Activity progress:** terminal tasks / all instantiated tasks.

Never let a user directly set the case to Complete. A completion service evaluates requirements transactionally, records the rule version and result, and emits an audit event.

## 8. Template Model

Templates should be composable rather than copied per employee:

```text
base company template
  + employment-type module
  + location module
  + department module
  + role module
  + approved access-profile module
  + case-specific exception/addition
  = immutable onboarding-case requirement snapshot
```

### Recommended dimensions

| Dimension          | Use                                     | Example                                                   |
| ------------------ | --------------------------------------- | --------------------------------------------------------- |
| Company base       | Universal requirements                  | Handbook, security orientation, manager welcome           |
| Employment type    | Worker-specific obligations             | Full-time benefits versus contractor access expiry        |
| Location/work mode | Physical and regional requirements      | Badge, parking, remote shipment                           |
| Department         | Shared tools/process                    | Service desk procedures for IT                            |
| Role/job family    | Job-specific readiness                  | Technician systems, safety and vehicle requirements       |
| Access profile     | Authorized entitlement bundle reference | Standard field technician access, approved by IT/security |

Avoid free-form “permissions” as a template-selection dimension. Templates may request an approved access profile, but they must not themselves confer access. Conflicts use an explicit precedence rule: case-specific approved override → role → department → location → employment type → company base. A publish-time validator should reject duplicate stable task keys unless a declared override exists.

Templates require draft, review, published, retired states; semantic version; effective date; owner; change notes; and approval. Publishing runs validation for cycles, unresolved role queues, invalid due-date anchors, missing evidence rules, and duplicate keys. Existing cases never silently change when a new version is published.

## 9. Integration Opportunities

| Integration                 | Realistic value                                                | Access/complexity                                                                                                                              | Portfolio treatment                                                                        |
| --------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| HRIS/payroll                | Hire/start-date trigger; employee reference; completion status | Vendor-specific auth, contracts, webhooks, and data fields; do not assume access                                                               | Adapter interface plus fixture/CSV import; validate one vendor only with an actual sandbox |
| Microsoft Entra/Graph       | Accounts, groups, licenses, lifecycle workflow evidence        | Real APIs exist, but provisioning and licensing require elevated permissions, roles, licenses, and a controlled tenant [S07–S09, S17, S20–S21] | Simulate privileged actions; document request/approve/execute/reconcile states             |
| Microsoft Graph calendar    | First-day schedule/event                                       | Delegated `Calendars.ReadWrite`; personal and work accounts supported for user calendars [S17–S19]                                             | **Recommended single real MVP integration**                                                |
| Outlook/Teams notifications | Reminders and action links                                     | Consent, anti-spam, sender identity, delivery/retry concerns                                                                                   | In-app notifications first; add later                                                      |
| SharePoint/OneDrive         | Policy/document references and evidence                        | File permissions and sensitive-content governance                                                                                              | Store links/IDs, not copied documents, in MVP                                              |
| ConnectWise PSA/ITSM        | Create/link provisioning tickets                               | API availability and credentials vary by deployment/agreement                                                                                  | Generic ticket adapter plus synthetic fixture until validated                              |
| LMS                         | Training assignments/completions                               | Vendor API/webhook availability varies                                                                                                         | Manual verified evidence or CSV import in MVP                                              |
| Physical access             | Badge/access issuance                                          | Often proprietary, local, or integrator-gated                                                                                                  | Human task/evidence only                                                                   |

### Recommended integration contract

Each adapter should expose capability metadata and return a normalized execution record containing request hash/idempotency key, external object ID, status, timestamps, actor/service identity, retryability, sanitized error, and reconciliation result. “API exists” is not equivalent to “portfolio access is available.”

### Why calendar first

Creating a synthetic first-day calendar event is visible, useful, reversible, and narrower than directory provisioning. It exercises real OAuth and an external write while requiring an explicit user action and a constrained delegated permission. The adapter must preview the payload, require confirmation, use a stable transaction ID/idempotency strategy, record the external event ID, support update/delete reconciliation, and clearly label fixture mode. If a test Microsoft account cannot be obtained, ship the MVP without a real integration rather than fake one.

## 10. AI vs Deterministic Responsibilities

| Responsibility                               |                  Human |                       Deterministic/system |             API automation |                                 AI-assisted |
| -------------------------------------------- | ---------------------: | -----------------------------------------: | -------------------------: | ------------------------------------------: |
| Select/approve case template                 |        **Accountable** |                       Validate composition |                          — |                                Suggest only |
| Calculate dates, dependencies, overdue flags |      Review exceptions |                                    **Own** |                          — |                                           — |
| Determine required completion                |        Validate policy |                                    **Own** |     Supply verified status |                                           — |
| Grant access or approve entitlements         |                **Own** |                       Enforce approval/SoD | Execute authorized request |                                       Never |
| Validate legal/payroll form completeness     |         **Own policy** | Field/workflow validation in source system |     Read status if allowed |                         Never authoritative |
| Summarize case for manager                   |                 Review |                        Supply source facts |                          — |                        Draft with citations |
| Explain policy in plain language             | Approve source content |         Retrieve allowed published content |                          — | Draft/explain; link source; no legal advice |
| Answer employee questions                    |       Escalation owner |          Permission-filter retrieval first |                          — |           Grounded answer or safe no-answer |
| Detect missing evidence metadata             |                 Review |                     Schema/rule validation |     Reconcile external IDs |                    Highlight ambiguous gaps |
| Create learning plan                         |       Manager approves |            Enforce predefined requirements |       LMS assignment later |          Personalize sequence/examples only |
| Write welcome content                        |    Manager/HR approves |                         Template variables |                          — |                          Draft tone/content |
| Waive, cancel, reopen, or close              |       Authorized human |                   Enforce policy and audit |                          — |                                Never decide |

AI output must be labeled, source-linked, permission-filtered before prompting, excluded from the completion calculation, and reviewable. Do not send payroll contents, identity secrets, emergency contacts, medical/benefits details, or unrestricted documents to a model. The MVP does not need AI to prove its value; if included, the safest feature is a cited manager status brief generated only from already-authorized structured case facts.

## 11. Data Model

### Core MVP entities

| Entity                             | Purpose and key relationships                                                                          |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Organization                       | Tenant/security boundary; owns configuration and users                                                 |
| Person                             | Minimal identity profile; specialized as employee/user references                                      |
| Employee                           | References authoritative HR identity; belongs to department, role, location; has cases                 |
| Department, JobRole, Location      | Template-selection and reporting dimensions                                                            |
| OnboardingCase                     | One employee journey; references employee, coordinator, start date, lifecycle state, template snapshot |
| WorkflowTemplate / TemplateVersion | Reusable definition and immutable published version                                                    |
| TemplateTask                       | Definition for stable key, owner rule, dates, controls, visibility                                     |
| Task                               | Case-specific instantiated work item; belongs to one case                                              |
| TaskDependency                     | Directed prerequisite edge between tasks                                                               |
| Assignment                         | Task-to-user/role-queue accountability history                                                         |
| Approval                           | Request, approver, decision, comments, timestamps; belongs to task or case gate                        |
| Evidence                           | Metadata/reference, type, issuer, verification state, checksum/external ID; belongs to task            |
| Exception                          | Waiver/deviation with scope, reason, approver, expiry, compensating control                            |
| AuditEvent                         | Append-only actor/action/target/timestamp/before-after summary/correlation ID                          |
| IntegrationExecution               | Adapter request/result, external ID, idempotency key, error/reconciliation state                       |

### Deferred or specialized entities

`Document`, `TrainingRequirement`, `Equipment`, `Account`, and `Permission` should begin as typed task/evidence metadata or external references. Promote one to a full entity only when the MVP needs independent lifecycle, search, ownership, or reuse. For example, Equipment becomes an entity when inventory assignment/return matters; Permission becomes an approved access-profile reference when entitlement reconciliation is implemented.

### Relationship sketch

```text
Organization
 ├─ Employee ── Department / JobRole / Location
 │    └─ OnboardingCase ── TemplateVersion snapshot
 │         ├─ Task ──< TaskDependency >── Task
 │         │    ├─ Assignment
 │         │    ├─ Approval
 │         │    ├─ Evidence
 │         │    └─ Exception
 │         ├─ IntegrationExecution
 │         └─ AuditEvent
 └─ WorkflowTemplate ──< TemplateVersion ──< TemplateTask
```

Do not store credentials in Account records, document binaries in the primary database, or sensitive evidence content when an authorized external reference is sufficient.

## 12. Architecture Options

| Layer          | Option A — Portfolio demonstration                                          | Option B — Production-minded SMB                          | Option C — Enterprise orchestration                                        |
| -------------- | --------------------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------- |
| Frontend       | Responsive Next.js app; explicit demo persona switch over seeded identities | Next.js web/PWA with role-aware navigation                | Web plus employee portal/Teams integration, accessibility/localization     |
| Backend/API    | TypeScript service or Next.js server modules; REST; single deployable       | Modular NestJS/TypeScript API; OpenAPI; tenant boundary   | Domain services behind API gateway; event-driven contracts                 |
| Database       | PostgreSQL + ORM; one synthetic tenant                                      | Managed PostgreSQL; tenant keys and row-level defense     | Partitioned/tenant-isolated stores; read models/search                     |
| Identity       | Seeded demo personas; no real employee authentication claim                 | Entra ID/OIDC; app roles plus internal policy mapping     | Workforce federation, SCIM, conditional access, fine-grained policy engine |
| Workflow       | Domain state machine and scheduled evaluator                                | Durable jobs/outbox; versioned rules; retry queues        | Dedicated orchestration engine plus event bus and human-task service       |
| Notifications  | In-app activity center; console/test email                                  | Email/Teams adapters with preferences and retry           | Enterprise notification service and escalation policies                    |
| Scheduled work | Process-local scheduler acceptable for demo                                 | Durable queue/cron worker with locking                    | Managed scheduler and distributed workers                                  |
| Integration    | Adapter ports; fixture adapters; optional Graph calendar                    | HRIS/ITSM/Graph adapters; webhook ingress; reconciliation | Connector platform/iPaaS, canonical events, DLQ, replay                    |
| AI             | Omit or cited manager brief from synthetic facts                            | Private gateway, prompt/version logging, redaction, evals | Governed AI platform, retrieval policy, regional controls, monitoring      |
| Documents      | Synthetic metadata and safe links                                           | Encrypted object storage; malware scan; retention         | Enterprise content system/DLP/records management                           |
| Audit          | Append-only database table, actor and correlation IDs                       | Append-only event store/export; tamper detection          | Central SIEM, WORM retention where required, cross-system correlation      |
| Secrets        | Environment variables outside Git                                           | Managed secret vault and workload identity                | Enterprise vault/HSM, rotation and privileged access workflows             |
| Deployment     | Containerized app on one managed platform                                   | Separate web/API/worker, managed DB, backups, IaC         | Multi-environment cloud landing zone, HA/DR, observability/SRE             |

### Tradeoffs

**Option A** is recommended for the portfolio. A well-structured modular monolith demonstrates boundaries without infrastructure theater. Its limitation is that scheduled jobs and demo identity are not production controls; label them honestly.

**Option B** is the credible next step for an SMB pilot. The important upgrades are real identity, tenant isolation, durable background work, secure document handling, backups, operational monitoring, and tested integration reconciliation—not microservices.

**Option C** is justified only for many tenants, high workflow volume, strict residency/retention, a large connector estate, or independent team ownership. It increases consistency and resilience needs and should not shape the MVP prematurely.

## 13. Security Considerations

| Risk                                    | Required control                                                                                                                              |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Employee PII exposure                   | Data minimization; field classification; purpose-based access; masking; retention/deletion policy; no real data in public demo                |
| Cross-employee/tenant data access       | Server-side object and field authorization on every request; tenant-scoped queries; negative authorization tests [S14–S16]                    |
| Payroll/benefits overreach              | Store status/reference only; isolate roles; never ingest election contents for the MVP                                                        |
| Privileged identity actions             | Approval plus separation of duties; least-privileged app scopes; controlled service identity; preview and reconciliation [S17, S20–S21]       |
| Credentials/secrets                     | Never store account passwords; managed secret storage; rotation; redact logs and errors                                                       |
| Documents/evidence                      | External authorized references when possible; encrypted storage, malware scanning, signed URLs, strict content-type/size controls if uploaded |
| Authorization through demo toggle       | Treat toggle as presentation only; production identity and API response policies enforce access                                               |
| Completion fraud/error                  | Deterministic rule evaluation, evidence validation, approval gates, reasoned exceptions, no direct “complete case” mutation                   |
| Audit tampering                         | Append-only events, trusted server time, actor/service identity, correlation IDs, restricted export, retention policy                         |
| Integration replay/duplication          | Idempotency keys, request hashes, external IDs, retry policy, dead-letter/reconciliation states                                               |
| AI data leakage/hallucination           | Permission filtering before prompt, minimum fields, sensitive-category denylist, citations, no authoritative decisions, safe no-answer        |
| Template supply-chain error             | Versioned immutable publications, peer approval, validation, rollout/effective date, case snapshot                                            |
| Start-date or hire cancellation changes | Recalculate/preview impact, require confirmation, cancel queued external actions, preserve audit                                              |
| Offboarding gap                         | Record assets/accounts/access created or referenced so a later offboarding process can reconcile them                                         |

Security logging must avoid becoming a second PII database. Audit events should record identifiers and bounded change summaries, not full document contents, passwords, tokens, or unnecessary before/after sensitive values.

## 14. MVP Recommendation

### Product slice

Build one polished synthetic scenario for **Summit & Sage Services**, or another clearly fictional company, with:

- 6–8 synthetic employees/cases across technician, office administrator, and manager templates;
- Admin View with portfolio filters, required readiness, overdue/blocked work, owners, due dates, approvals, and case audit;
- Employee View with welcome, next action, first-day schedule, contacts, assigned documents/training links, accounts/equipment summaries, and progress;
- the eight-stage lifecycle and milestone dates;
- composable templates and a visible instantiated requirement snapshot;
- all-of task dependencies and cycle validation;
- blocked and calculated overdue behavior;
- one approval flow with separation of duties;
- one reasoned exception/waiver flow;
- deterministic completion and dual progress metrics;
- append-only audit history;
- responsive and keyboard-accessible UI;
- optional real Graph calendar adapter plus fixture mode.

### Exclude from MVP

- Real HR/payroll data or document collection;
- real account, group, license, or device provisioning;
- a general workflow designer;
- arbitrary conditional expressions;
- multi-tenant billing/admin;
- full LMS, inventory, e-signature, chat, or knowledge-base features;
- autonomous AI actions;
- claims of compliance certification or production deployment.

### Acceptance outcomes

The demonstration should make five facts obvious within five minutes:

1. The admin knows why a case is not ready.
2. The employee sees only relevant work and context.
3. A dependency prevents premature work.
4. An approval/evidence rule prevents false completion.
5. Every consequential change appears in the audit timeline.

### Discovery gates before coding

- Interview 5–8 HR/operations/IT/manager participants from at least three organizations.
- Capture one real, sanitized current-state onboarding map and quantify handoffs, tools, delays, and exception types.
- Validate the technician/office/manager template decomposition with practitioners.
- Confirm a test Microsoft account and consent flow if retaining Graph calendar; otherwise remove the integration from MVP scope.
- Write a one-page data classification and retention decision before designing fields.

## 15. Portfolio Evidence

| Target identity                  | What LaunchPath can prove                                                          | Interview story                                                                                        |
| -------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| AI Integrator                    | AI kept inside an evidence-linked, permission-filtered advisory boundary           | “I separated probabilistic explanation from deterministic readiness and authorization.”                |
| Business Systems professional    | Clear systems-of-record map and normalized cross-functional case model             | “I avoided rebuilding HRIS/payroll and designed responsible handoffs instead.”                         |
| Workflow Automation professional | Templates, dependencies, approvals, exceptions, retries, and reconciliation        | “I turned a memory-driven process into explicit states and control gates.”                             |
| AI Adoption Leader               | Safe use cases, excluded decisions, human review, and explainability               | “I chose a smaller trustworthy AI feature rather than forcing AI into a legal/security decision.”      |
| Solutions Consultant             | Persona discovery, market framing, options, tradeoffs, and phased roadmap          | “I narrowed the solution after competitive and feasibility research.”                                  |
| Emerging AI Solutions Architect  | Identity, data, workflow, integration, audit, security, and deployment boundaries  | “I designed a portfolio architecture that can evolve without pretending the demo is enterprise-ready.” |
| Operator + Integrator + Coach    | Executable process plus a simple employee experience and visible operating cadence | “I made accountability legible to both administrators and the person being onboarded.”                 |

Additional evidence artifacts should include a current/future-state service blueprint, decision log, threat model, role-permission tests, template validation tests, integration failure demo, accessibility review, and a short narrated walkthrough. The repository should distinguish discovered facts, design decisions, assumptions, and future hypotheses.

## 16. Risks and Unknowns

| Risk/unknown                         | Why it matters                                                   | Discovery response                                                              |
| ------------------------------------ | ---------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Category may be crowded              | Enboarder and ServiceNow already sell orchestration              | Win on narrow SMB clarity and portfolio evidence, not novelty claims            |
| SMB willingness to add another tool  | A control layer adds administration                              | Validate that avoided delays/rework exceed coordination cost                    |
| Source data quality                  | Wrong start dates/roles create wrong tasks                       | Define authoritative fields, freshness, reconciliation, and exception ownership |
| Template maintenance                 | Templates can become another stale checklist                     | Assign owners, versions, reviews, effective dates, and usage feedback           |
| Sensitive-data scope creep           | Onboarding naturally attracts PII/documents                      | Minimize data and use references/status; classify every field                   |
| Manager adoption                     | Manager tasks often become the bottleneck                        | Make asks small, timed, mobile-friendly, and escalatable; interview managers    |
| Integration access                   | Vendor APIs may be licensed, restricted, or unavailable          | Adapter/fixture-first; claim only verified access                               |
| Graph calendar value                 | Visible but not core provisioning                                | Keep optional and small; do not let it delay the workflow demo                  |
| Demo versus production authorization | Persona toggle can mislead reviewers                             | Clearly label demo mode and document server-side production model               |
| Completion edge cases                | Waivers, cancellations, rehires, changed starts complicate rules | Limit MVP scenarios; version the rule and capture reasoned exceptions           |
| Offboarding implications             | Onboarding creates access and assets that later need removal     | Preserve external IDs/evidence; plan Joiner–Mover–Leaver extension              |
| Jurisdictional/legal variation       | Required documents and retention differ                          | Avoid legal claims; have qualified HR/legal owners configure requirements       |

## 17. Recommended Next Action

**Final decision: narrow and build as proposed only after repositioning LaunchPath as an onboarding orchestration and assurance layer. Do not build it as an HRIS, payroll product, identity provider, LMS, or general workflow platform.**

The immediate next action is a two-week validation sprint, not coding:

1. Interview 5–8 target users across HR/operations, hiring management, and IT.
2. Produce one sanitized current-state swimlane showing systems, owners, wait states, approvals, and failure points.
3. Test the proposed case lifecycle and template composition against two contrasting roles.
4. Confirm which three readiness metrics matter: recommended starting set is day-one readiness, required-readiness percentage, and time blocked by function.
5. Decide Graph calendar go/no-go based on a real test account and consent experiment.
6. Hold a discovery review with explicit acceptance criteria: repeated pain, identifiable buyer/owner, willingness to maintain templates, and evidence that existing HRIS/checklists do not already solve the control problem.

If those gates pass, authorize an MVP product brief and interaction prototype. If users report that their existing suite already provides sufficient cross-functional visibility, stop or reposition the work as a **reference architecture and implementation playbook** rather than a standalone product. Until that review occurs, **do not begin application implementation**.
