# SHOP-ST-039: Login Rate-Limiting / Account Lockout

**User Story:** As a product owner, I want repeated failed logins throttled, so that brute-force credential attacks are impractical.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-039](https://bootcamp2.spurquality.com/story-details/SNHE-ST-039)
- **PRD ID:** SHOP-ST-039 (FRS/PRD v1.5, section 6.30)
- **PRD epic:** SHOP-EP-003 Account, Identity & Security
- **Implementation status:** Backlog

## Functional Requirements

- After a defined number of consecutive failed logins for a username and/or source, further attempts are temporarily blocked, for example for 15 minutes.
- Blocked attempts show a "too many attempts" error, distinct from invalid credentials.

## Business Rules

- A successful login resets the failed-attempt counter.
- Counts and lockouts are tracked on the server and cannot be bypassed by retrying immediately.

## Layers Touched

Frontend (lockout message) and backend (counter and lockout in POST /api/auth/login).

## Acceptance Criteria

- **AC1:** Given the configured number of consecutive failures, when the next attempt is made, even with correct credentials, then it is rejected with a lockout message.
- **AC2:** Given the lockout window has passed, when the user logs in correctly, then login succeeds.
- **AC3:** Given fewer failures than the threshold, when the user logs in successfully, then the count resets to zero.

## Open Question

- What are the attempt threshold and lockout duration, and is lockout tracked by username, source or both?
