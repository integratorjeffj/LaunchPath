# MVP Threat Model

| Threat                               | MVP control                                                        | Production gap                                                              |
| ------------------------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------------- |
| Cross-employee access                | Separate server-side persona selectors and negative selector tests | Real identity, tenant, relationship, object, and field policy enforcement   |
| False completion                     | Versioned deterministic rule with tested approval/evidence gates   | Transactional persistence and concurrency controls                          |
| Sensitive data leakage               | Synthetic fixtures only; prohibited categories documented          | Classification enforcement, retention, DLP, restricted exports              |
| Privilege escalation                 | No live privileged provisioning                                    | Least-privileged service identities, approvals, separation of duties        |
| Integration replay                   | Live adapters deferred and simulation labeled                      | Idempotency keys, request hashes, retry/dead-letter reconciliation          |
| Audit tampering                      | Append-oriented UI and domain boundary                             | Append-only persistence controls and governed export/retention              |
| AI prompt leakage or unsafe decision | AI deferred and prohibited from authoritative decisions            | Permission-filtered prompts, citations, evaluation, safe no-answer behavior |
