# SHOP-ST-038: Role-Based Access Control (RBAC)

**User Story:** As a product owner, I want distinct customer, support and admin roles, so that privileged actions like catalog management aren't available to regular shoppers.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-038](https://bootcamp2.spurquality.com/story-details/SNHE-ST-038)
- **PRD ID:** SHOP-ST-038 (FRS/PRD v1.5, section 6.29)
- **PRD epic:** SHOP-EP-003 Account, Identity & Security
- **Implementation status:** Backlog
- **Related story:** SHOP-ST-017 Admin / Catalog Management depends on this one.

## Functional Requirements

- Each user record gains a role, for example customer, support or admin.
- Admin-only endpoints check the user's role on the server and return 403 to non-admins.
- Admin-only UI is visible only to admins.

## Business Rules

- The default role on signup is customer.
- Server-side checks are the primary enforcement. Hiding UI controls is not sufficient.

## Layers Touched

Frontend (role-based visibility) and backend (role field, authorization checks).

## Acceptance Criteria

- **AC1:** Given a customer, when they call an admin-only endpoint directly, then the response is 403.
- **AC2:** Given an admin, when they use the app, then they can see and use admin-only UI that customers never see.
- **AC3:** Given client-side UI hiding is present, when a request reaches the server, then the role is still enforced there.

## Decision Needed Before Implementation

- The exact permission matrix must be documented, including what support can view and change.
