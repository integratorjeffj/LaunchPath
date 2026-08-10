# ADR-002: Use a TypeScript Modular Monolith for the Portfolio MVP

- Status: Accepted
- Date: 2026-08-10

## Context

The portfolio must communicate business-system judgment and trustworthy controls without infrastructure theater.

## Decision

Use Next.js and TypeScript with pure domain modules, server-side view selectors, synthetic fixtures, automated tests, and clear repository/adapter ports. Defer PostgreSQL until the workflow slice is proven; preserve a migration path rather than pretending fixture storage is production persistence.

## Consequences

- One deployable application keeps the demo understandable.
- Domain behavior remains testable without a browser or database.
- Fixture mode is visibly labeled.
- Production identity, persistence, background work, and integration concerns remain documented gaps.
