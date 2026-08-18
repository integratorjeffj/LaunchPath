# LaunchPath

**Turns an accepted candidate into a verifiably ready employee, giving HR, IT, facilities, payroll, and hiring managers one place to see who owes what, what is blocked, and whether the readiness standard is actually met.**

[**Live Demo →**](https://integratorjeffj.github.io/LaunchPath/) · [Five-minute demo](docs/demo-runbook.md) · [Architecture blueprint](docs/architecture/blueprint.md) · [Product brief](docs/product-brief.md)

`Next.js 16` `React 19` `TypeScript` `Vitest` `static export to GitHub Pages`

Hiring creates a deadline; it does not guarantee readiness. HR, IT, facilities, managers, payroll, and training owners work across separate systems and informal checklists, so nobody holds the whole picture. LaunchPath is the shared control surface that makes ownership, dependencies, evidence, approvals, exceptions, and readiness visible, without pretending to replace HRIS, payroll, identity, training, or service-management systems.

## See it in 60 seconds

1. **Open the Admin view and select Avery Morgan.** Required readiness and activity progress are reported as two separate numbers on purpose: finishing optional work does not move the readiness bar.
2. **Find "Prepare field laptop," then "Enroll MFA."** The laptop is blocked on a supply issue with a named resolver and review date. MFA is not blocked, it is simply not reachable yet: it waits on the Microsoft 365 account, which itself waits on the employee profile. Try to mark the case Complete. There is no control that does it.
3. **Toggle to the Employee view.** The blocker detail and the audit timeline disappear. The same person now sees next steps, first-day schedule, and named contacts, and nothing else. The filtering happens server side, not by hiding elements in the browser.

![LaunchPath admin readiness dashboard](docs/images/admin-dashboard.png)

![LaunchPath employee view showing next steps, schedule, and contacts](docs/images/employee-dashboard.png)

> Portfolio disclosure: every organization, person, task, evidence reference, and operational event is synthetic. The current integration mode is fixture/simulated. This is not production-ready HR software and makes no compliance, customer, or measured-outcome claims.

## What ships today

- Admin portfolio with blocked/overdue ownership and deterministic readiness
- Employee need-to-know experience with next steps, schedule, and contacts
- All-of task dependencies and cycle validation
- Evidence and approval gates
- Required readiness separated from optional activity progress
- Append-oriented audit timeline
- Seven synthetic cases across technician, office-administrator, and manager roles
- Responsive and keyboard-accessible interaction with reduced-motion support

## Deterministic assurance

LaunchPath does not allow a user or AI feature to set a case to Complete. Rule `readiness-v1` requires every required task to be completed or validly waived, every mandatory approval to pass, no unresolved required work, and final manager and coordinator validation.

Those are testable claims, so they are tested:

- [`src/domain/readiness.test.ts`](src/domain/readiness.test.ts) covers the rule itself: optional work stays out of required readiness, overdue is derived without mutating task state, a dependent task cannot become ready early, final manager and coordinator validation is required, and the template dependency graph rejects cycles.
- [`src/domain/selectors.test.ts`](src/domain/selectors.test.ts) covers the persona boundary: admins receive the full operational portfolio, employees receive only employee-visible tasks and no audit log, and notifications are derived deterministically per persona.

Run them with `npm test`.

AI is deliberately deferred. A future manager brief may summarize permission-filtered facts, but AI may never grant access, approve, waive, cancel, reopen, or decide readiness.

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

---

[View my GitHub profile](https://github.com/integratorjeffj) · [LinkedIn](https://www.linkedin.com/in/integratorjeffj/)
