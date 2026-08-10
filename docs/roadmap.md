# Portfolio Roadmap

## Milestone 1 — Explainable readiness

- Synthetic case portfolio and personas
- Admin/Employee server-side view models
- Dependency-aware task state
- Required readiness and activity progress
- Approval/evidence gates and audit timeline
- Responsive, accessible UI and automated checks

Demo checkpoint: explain in under five minutes why Avery Morgan is blocked and what each persona sees next.

## Milestone 2 — Controlled actions

- Complete/submit/approve transitions
- Separation-of-duties negative paths
- Reasoned block, waiver, reopen, reassign, and due-date change flows
- Immutable case snapshot viewer

Demo checkpoint: prove that completion cannot be clicked into existence.

## Milestone 3 — Durable orchestration

- PostgreSQL schema and migrations
- Transactional readiness evaluation and audit
- Server-side role/object/field authorization tests
- Template composition, publication, and cycle validation

Demo checkpoint: publish a new template without changing an existing case snapshot.

## Milestone 4 — Safe integration seam

- Calendar payload preview and fixture adapter
- Idempotency, retry, failure, and reconciliation demonstration
- Optional delegated Graph adapter only with a safe test tenant

Demo checkpoint: distinguish simulated and live behavior without ambiguity.

## Parallel validation track

Interview 5–8 HR/operations, manager, and IT participants across at least three organizations; map one sanitized workflow; quantify waits and exceptions; validate templates and metrics; then continue, narrow further, or reposition as a reference architecture.
