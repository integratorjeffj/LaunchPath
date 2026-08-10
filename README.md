# LaunchPath

**Accepted candidate → verifiably ready employee.**

LaunchPath is a portfolio-quality onboarding orchestration and assurance layer. It makes cross-functional ownership, dependencies, evidence, approvals, exceptions, and readiness visible without pretending to replace HRIS, payroll, identity, training, or service-management systems.

> Portfolio disclosure: every organization, person, task, evidence reference, and operational event is synthetic. The current integration mode is fixture/simulated. This is not production-ready HR software and makes no compliance, customer, or measured-outcome claims.

![LaunchPath admin readiness dashboard](docs/images/admin-dashboard.png)

## Why this exists

Hiring creates a deadline; it does not guarantee readiness. HR, IT, facilities, managers, payroll, and training owners often work across separate systems and informal checklists. LaunchPath supplies the shared control surface: **who owes what, what is blocked, which evidence or approval is missing, and whether the defined readiness standard is satisfied.**

## Milestone 1

- Admin portfolio with blocked/overdue ownership and deterministic readiness
- Employee need-to-know experience with next steps, schedule, and contacts
- All-of task dependencies and cycle validation
- Evidence and approval gates
- Required readiness separated from optional activity progress
- Append-oriented audit timeline
- Seven synthetic cases across technician, office-administrator, and manager roles
- Responsive and keyboard-accessible interaction with reduced-motion support

## Architecture

```mermaid
flowchart LR
  B["Browser"] --> UI["Next.js server-rendered UI"]
  UI --> S["Server-side persona selectors"]
  S --> D["Deterministic workflow domain"]
  D --> R["Fixture repository port"]
  D --> A["Simulated adapter port"]
  D -. deferred .-> P["PostgreSQL"]
  A -. optional later .-> G["Microsoft Graph calendar"]
```

The modular monolith keeps the portfolio understandable while preserving seams for real identity, PostgreSQL, durable jobs, and optional delegated Microsoft Graph calendar access. Read the [architecture blueprint](docs/architecture/blueprint.md) and [decision records](docs/architecture/decisions/).

## Deterministic assurance

LaunchPath does not allow a user or AI feature to set a case to Complete. Rule `readiness-v1` requires every required task to be completed or validly waived, every mandatory approval to pass, no unresolved required work, and final manager and coordinator validation.

AI is deliberately deferred. A future manager brief may summarize permission-filtered facts, but AI may never grant access, approve, waive, cancel, reopen, or decide readiness.

## Run locally

Requirements: Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and use the **Admin | Employee** demo-persona control.

## Verify

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

## Documentation

- [Product brief](docs/product-brief.md)
- [Discovery report](docs/discovery/launchpath-discovery-report.md) and [source register](docs/discovery/source-register.md)
- [Architecture blueprint](docs/architecture/blueprint.md)
- [Roadmap](docs/roadmap.md) and [sequential issue register](docs/issue-register.md)
- [Data classification](docs/security/data-classification.md) and [threat model](docs/threat-model.md)
- [Accessibility review](docs/accessibility-review.md)
- [Five-minute demo](docs/demo-runbook.md)

## Validation status

The owner authorized this narrowed portfolio MVP while the recommended practitioner interviews remain pending in parallel. See [ADR-001](docs/architecture/decisions/ADR-001-validation-gate.md). The repository does not claim those interviews have occurred.

## License

[MIT](LICENSE)
