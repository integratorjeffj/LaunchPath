# LaunchPath Repository Instructions

LaunchPath is an employee-onboarding orchestration and assurance portfolio product. It is not an HRIS, a payroll system, an identity provider, an LMS, or a general workflow engine.

## Authoritative documents

Read these before changing product behavior:

1. `docs/discovery/launchpath-discovery-report.md`
2. `docs/discovery/source-register.md`
3. `docs/product-brief.md`
4. `docs/architecture/blueprint.md`
5. `docs/architecture/decisions/`

When documents conflict, preserve the narrower security, privacy, authorization, or AI boundary and record a new ADR.

## Non-negotiable boundaries

- Use only unmistakably synthetic organizations and people.
- Completion and readiness are deterministic; users and AI cannot directly mark a case complete.
- Treat the Admin/Employee toggle as a demo affordance, never as a production authorization boundary.
- Separate completion from approval and enforce separation of duties in domain logic.
- Keep overdue as a calculated flag, not a task state.
- Required readiness and activity progress are separate metrics.
- Published template versions and case snapshots are immutable concepts.
- Store evidence metadata or external references, not sensitive document contents.
- Never store credentials, payroll contents, benefits details, medical information, or real employee data.
- Label integrations as live, simulated, imported, deterministic, AI-generated, or human-decided.
- AI is advisory only and may not grant access, waive controls, or determine readiness/completion.
- Consequential state changes require reasons where applicable and append-oriented audit events.

## Delivery discipline

- Keep the modular-monolith boundary clear: UI, application/domain logic, adapters, and persistence concerns must not collapse into one another.
- Prefer vertical milestones that leave a working, demonstrable product.
- Add or update tests for readiness, dependencies, approvals, exceptions, authorization response shapes, and template validation.
- Run formatting, linting, type checking, tests, and production build before committing.
- Do not claim validation interviews, production readiness, compliance, live integrations, customers, or measured outcomes without evidence.
