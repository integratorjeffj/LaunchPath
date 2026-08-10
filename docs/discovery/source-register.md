# LaunchPath Discovery Source Register

Research snapshot: **2026-08-10**. Sources were accessed on that date unless otherwise noted. Primary vendor, standards-body, and platform-owner documentation was preferred. Vendor pages are evidence of published capabilities and positioning, not independent proof of outcomes, usability, price, or implementation quality.

## Source quality legend

- **Primary technical** — platform-owner API, administrator, security, or product documentation.
- **Primary commercial** — vendor product material; authoritative for current positioning and published features, but promotional.
- **Primary standard/guidance** — recognized standards or security-project publication.

## HRIS, HCM, and employee-experience sources

### S01 — BambooHR onboarding

- URL: https://www.bamboohr.com/platform/onboarding/
- Type: Primary commercial
- Used for: HRIS onboarding capabilities including employee record synchronization, packets, e-signatures, checklists, first-day information, and offboarding.

### S02 — Workday Hire business-process guidance

- URL: https://doc.workday.com/admin-guide/en-us/manage-workday/business-processes/business-processes-guidelines/hire-business-process-guidelines--new-.html
- Type: Primary technical/product documentation
- Used for: Hire as an HCM business process coordinating steps, approvals, security groups, system actions, and rule-based variants.

### S03 — Workday Onboarding Plans

- URLs:
  - https://doc.workday.com/admin-guide/en-us/human-capital-management/recruiting/onboarding-experience/setup-considerations--onboarding-experience.html
  - https://doc.workday.com/admin-guide/en-us/human-capital-management/recruiting/onboarding-experience/concept--preboarding-and-onboarding.html
- Type: Primary technical/product documentation
- Used for: Preboarding, plan audiences, due dates, employee progress, personalized content, forms, compliance tasks, and manager status reporting.

### S04 — Rippling Identity and Access Management

- URL: https://www.rippling.com/products/it/identity-access-management
- Type: Primary commercial
- Used for: HR-linked identity, application/device onboarding, access policy, approval-chain, role-change, and offboarding positioning.

### S05 — Enboarder

- URL: https://enboarder.com/
- Type: Primary commercial
- Used for: Direct evidence that an employee-lifecycle orchestration layer above HR and IT systems is an established product position; personalized journeys and grounded assistants.

## Service delivery, identity, workflow, task, and training sources

### S06 — ServiceNow Lifecycle Events

- URL: https://www.servicenow.com/docs/r/employee-service-management/lifecycle-events/using-lifecycle-events.html
- Type: Primary technical/product documentation
- Used for: HR cases fulfilled through cross-department lifecycle activities and activity sets; new-hire onboarding as a lifecycle event.

### S07 — Microsoft Entra Lifecycle Workflows overview

- URL: https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows
- Type: Primary technical
- Used for: Joiner–Mover–Leaver model, automated tasks, execution conditions, and identity-governance scope.

### S08 — Create and deploy Entra Lifecycle Workflows

- URLs:
  - https://learn.microsoft.com/en-us/entra/id-governance/create-lifecycle-workflow
  - https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflows-deployment
- Type: Primary technical
- Used for: Template/rule model, supported onboarding/offboarding tasks, testing guidance, scheduling, custom extensions, and Microsoft Entra ID Governance licensing prerequisites.

### S09 — Microsoft Graph Lifecycle Workflows APIs

- URLs:
  - https://learn.microsoft.com/en-us/graph/api/resources/identitygovernance-lifecycleworkflows-overview?view=graph-rest-1.0
  - https://learn.microsoft.com/en-us/graph/tutorial-lifecycle-workflows-onboard-custom-workflow
- Type: Primary technical
- Used for: v1.0 workflow/task/report capabilities, onboarding automation example, required attributes, Graph permissions, and administrative prerequisites.

### S10 — Power Automate approvals

- URL: https://learn.microsoft.com/en-us/power-automate/get-started-approvals
- Type: Primary technical/product documentation
- Used for: Human approval actions, everyone/first-responder/sequential patterns, notifications, Dataverse persistence, and licensing prerequisites.

### S11 — Asana employee onboarding template

- URLs:
  - https://asana.com/templates/employee-onboarding
  - https://help.asana.com/s/article/employee-onboarding?language=en_US
- Type: Primary commercial/product documentation
- Used for: General task-system strengths: templates, due dates, owners, subtasks, custom fields, documents, and role-tailored checklists.

### S12 — TalentLMS employee onboarding guide

- URL: https://www.talentlms.com/wp-content/uploads/documents/TalentLMS-A-complete-guide-to-setting-your-teams-up-for-success-1.pdf
- Type: Primary commercial/product guidance
- Used for: LMS as a purpose-built category for delivering onboarding courses and learning experiences; market-boundary context only.

## Security and control sources

### S13 — NIST SP 800-53 Revision 5

- URL: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
- Type: Primary standard/guidance
- Used for: Least privilege, separation of duties, audit record generation/review, access control, and security/privacy control framing. LaunchPath does not claim NIST compliance.

### S14 — OWASP API1:2023 Broken Object Level Authorization

- URL: https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/
- Type: Primary security guidance
- Used for: Per-object authorization checks on every API operation accepting object identifiers and negative authorization testing.

### S15 — OWASP API3:2023 Broken Object Property Level Authorization

- URL: https://owasp.org/API-Security/editions/2023/en/0xa3-broken-object-property-level-authorization/
- Type: Primary security guidance
- Used for: Field/property-level read/write authorization, response minimization, explicit schemas, and mass-assignment prevention.

### S16 — OWASP API5:2023 Broken Function Level Authorization

- URL: https://owasp.org/API-Security/editions/2023/en/0xa5-broken-function-level-authorization/
- Type: Primary security guidance
- Used for: Default-deny function authorization and consistent enforcement for administrative actions.

## Microsoft Graph integration sources

### S17 — Microsoft Graph permissions overview

- URL: https://learn.microsoft.com/en-us/graph/permissions-overview
- Type: Primary technical
- Used for: Delegated versus application permissions, admin consent, RBAC interaction, least privilege, and risk of broad directory permissions.

### S18 — Create an Outlook calendar event with Microsoft Graph

- URL: https://learn.microsoft.com/en-us/graph/api/calendar-post-events?view=graph-rest-1.0
- Type: Primary technical
- Used for: Real calendar-event API, supported account/cloud types, user/group calendar distinctions, and required permissions.

### S19 — Microsoft Graph permission best practices

- URL: https://learn.microsoft.com/en-us/graph/best-practices-graph-permission
- Type: Primary technical/security guidance
- Used for: Requesting the fewest privileges, preferring delegated or resource-specific access where possible, documenting consent, and reconsidering features that demand excessive scopes.

### S20 — Create a Microsoft Entra user with Microsoft Graph

- URL: https://learn.microsoft.com/en-us/graph/api/user-post-users?view=graph-rest-1.0
- Type: Primary technical
- Used for: Confirmation that user creation exists in v1.0, required properties, `User.Create` least-privileged permission, and the higher operational risk of real provisioning.

### S21 — Assign Microsoft 365 licenses

- URLs:
  - https://learn.microsoft.com/en-us/graph/api/group-assignlicense?view=graph-rest-1.0
  - https://learn.microsoft.com/en-us/graph/api/user-assignlicense?view=graph-rest-1.0
- Type: Primary technical
- Used for: License-assignment API existence, `LicenseAssignment.ReadWrite.All`, supported administrator roles, group-versus-user assignment, and why this is outside a public portfolio MVP.

## Research cautions

1. Published product capability is not proof that a feature is included in a specific plan, enabled by default, or suitable for a particular organization. Validate contracts, editions, regions, and tenant configuration before implementation.
2. “API exists” does not mean a portfolio developer will receive credentials, a sandbox, admin consent, required licenses, or permission to use production employee data.
3. Microsoft documentation and permissions can change. Reconfirm the selected Graph endpoint, v1.0 availability, consent type, least-privileged scope, supported account type, and tenant policy during implementation.
4. Vendor sites are naturally promotional. No private demos, trials, API applications, or customer reference checks were performed in this discovery phase.
5. Employment, tax, payroll, benefits, records-retention, accessibility, labor, and privacy obligations vary by jurisdiction and employer. The report is a product/architecture assessment, not legal, HR, or compliance advice.
6. The report intentionally avoids competitive pricing comparisons because LaunchPath’s decision depends on system boundaries and workflow value, not a time-sensitive price snapshot.
7. The TalentLMS source is category context rather than a detailed API-feasibility source. Any future LMS integration must be validated against the chosen vendor’s current developer documentation and actual customer plan.
