# SHOP-ST-037: Remember Me & Session Expiry

**User Story:** As a user, I want control over how long I stay logged in, so that shared devices and my own convenience are both supported.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-037](https://bootcamp2.spurquality.com/story-details/SNHE-ST-037)
- **PRD ID:** SHOP-ST-037 (FRS/PRD v1.5, section 6.28)
- **PRD epic:** SHOP-EP-003 Account, Identity & Security
- **Implementation status:** Backlog

## Functional Requirements

- Login gains a "Remember me" checkbox.
- When checked, the session is long-lived, for example 30 days. When unchecked, it ends when the browser closes.
- Sessions are tracked and expired on the server. Today's mock token is fixed per user and never expires, so it must be replaced or extended.

## Business Rules

- Every session expires after a defined absolute timeout, regardless of the checkbox.
- Logout invalidates the session immediately.

## Layers Touched

Frontend (checkbox and storage behavior) and backend (session expiry and invalidation).

## Acceptance Criteria

- **AC1:** Given "Remember me" was checked, when the browser is reopened, then the user is still logged in. Given it was unchecked, when the browser is closed, then the user is logged out.
- **AC2:** Given a session past its timeout, when the next request is made, then the user is treated as logged out, even if old client data remains.
- **AC3:** Given any session, when the user logs out, then it is invalidated immediately, regardless of the "Remember me" setting.
