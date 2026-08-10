# Data Classification and Retention Decision

## MVP policy

Only synthetic demonstration data may be committed. The MVP stores no document binaries, credentials, secrets, tax/payroll contents, benefits elections, emergency contacts, medical information, or real employer/customer data.

| Class                 | Examples                                                 | MVP handling                                           |
| --------------------- | -------------------------------------------------------- | ------------------------------------------------------ |
| Public                | Product documentation, fictional company description     | May be committed                                       |
| Synthetic operational | Fictional names, task state, fixture evidence references | May be committed and clearly labeled                   |
| Restricted HR         | Legal identity, tax/payroll/benefits, emergency contact  | Excluded; external status/reference only in future     |
| Restricted security   | Credentials, tokens, recovery codes, entitlement secrets | Prohibited                                             |
| Audit metadata        | Actor ID, bounded action summary, correlation ID         | Append-oriented; exclude sensitive before/after values |

Future deployments require field-level purpose classification, tenant/object authorization, configurable retention, deletion workflows for source-derived cache data, restricted audit export, and documented legal/HR ownership. No universal retention period is asserted by this portfolio.
