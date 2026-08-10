# Sequential Issue Register

Each issue is a vertical slice that leaves the application working.

| ID     | Slice                                    | Acceptance checkpoint                                                                                       |
| ------ | ---------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| LP-001 | Explainable readiness portfolio          | Admin can identify blocked/overdue owners; employee sees only own next actions; domain tests and build pass |
| LP-002 | Controlled task and approval transitions | Dependencies, evidence, approvals, and separation of duties prevent invalid completion; audit events append |
| LP-003 | Exception and waiver assurance           | Authorized, reasoned, expiring waiver resolves only its declared requirement                                |
| LP-004 | Versioned template composition           | Stable-key precedence, cycle rejection, publication validation, immutable case snapshot                     |
| LP-005 | Durable case persistence                 | PostgreSQL migrations and repository ports preserve transactional readiness/audit behavior                  |
| LP-006 | Authorization hardening                  | Tenant/object/field/function negative tests prove distinct response shapes                                  |
| LP-007 | Calendar fixture integration             | Preview, confirmation, idempotency, retry, and reconciliation are visible and audited                       |
| LP-008 | Optional Graph calendar integration      | Delegated consent in safe test tenant; explicit live label; delete/update reconciliation                    |
| LP-009 | Advisory manager brief evaluation        | Permission-filtered, cited draft only; deterministic facts remain authoritative                             |
| LP-010 | Portfolio release                        | Accessibility review, threat model, screenshots, demo runbook, disclosures, and limitations complete        |
