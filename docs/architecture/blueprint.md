# Architecture Blueprint

## Decision

LaunchPath begins as a TypeScript modular monolith: a responsive Next.js application, deterministic domain services, fixture-backed repositories/adapters, and clear seams for PostgreSQL and Microsoft Graph later.

```text
Browser
  -> server-rendered UI and route handlers
      -> application services / authorization policy
          -> deterministic workflow domain
          -> repository ports
          -> integration ports
              -> fixture adapters (MVP)
              -> Graph calendar adapter (deferred)
```

## Domain responsibilities

- Instantiate an immutable case snapshot from versioned requirements.
- Resolve all-of dependencies and reject cycles.
- Calculate overdue from due date and terminal state.
- Calculate required readiness separately from activity progress.
- Enforce evidence and approval requirements.
- Enforce separation of duties between completer and approver.
- Evaluate completion transactionally from rule version `readiness-v1`.
- Append audit events for consequential actions.

## Authorization model

Production responses must be shaped server-side by tenant, actor role, relationship, object, action, and field classification. The portfolio persona switch is labeled demo-only and calls distinct server-side selectors; it is not evidence of production authentication.

## Data strategy

The first milestone uses committed synthetic fixtures and pure domain functions. A later persistence milestone maps the documented entities to PostgreSQL with migrations. LaunchPath owns cases, task state, approvals, evidence references, exceptions, integration executions, readiness results, and audit history. External systems remain authoritative for employee, payroll, identity, training, and service-delivery facts.

## Integration strategy

Every adapter declares its mode: `live`, `simulated`, or `imported`. The MVP ships only simulated fixture adapters. A future Graph calendar adapter must use delegated consent, preview and explicit confirmation, least privilege, idempotency, external IDs, reconciliation, sanitized errors, and audit.

## AI strategy

AI is deferred. A future cited manager brief may summarize permission-filtered structured facts, but it cannot change state, grant access, approve, waive, cancel, reopen, or calculate readiness.

## Evolution path

1. Fixture-backed portfolio demonstration
2. PostgreSQL persistence and real OIDC authorization mapping
3. Durable jobs/outbox and optional Graph calendar adapter
4. Governed SMB deployment with managed secrets, monitoring, backups, and retention
