# SHOP-ST-035: Two-Factor Authentication (2FA)

**User Story:** As a user, I want to enable a second login factor, so that my account is harder to compromise.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-035](https://bootcamp2.spurquality.com/story-details/SNHE-ST-035)
- **PRD ID:** SHOP-ST-035 (FRS/PRD v1.5, section 6.26)
- **PRD epic:** SHOP-EP-003 Account, Identity & Security
- **Implementation status:** Backlog

## Functional Requirements

- A new account settings area lets users opt in to 2FA using a TOTP app or an emailed one-time code.
- With 2FA enabled, login first checks the username and password, then asks for a 6-digit code.
- Recovery codes or another recovery path exist for users who lose their second factor.

## Business Rules

- No session or token is issued until the second step succeeds.
- 2FA is optional. Other users keep the single-step login.

## Layers Touched

Frontend (settings, code prompt) and backend (secret and recovery code storage, two-step login).

## Acceptance Criteria

- **AC1:** Given 2FA is enabled, when the user enters a correct username and password, then they are not yet logged in and a code prompt appears.
- **AC2:** Given the code prompt, when a valid 6-digit code is entered, then login completes. When the code is invalid or expired, then it is rejected and the user is not logged in.
- **AC3:** Given 2FA is not enabled, when the user logs in, then it takes a single step, as today.
- **AC4:** Given a user has lost their second factor, when they need access, then a documented recovery path is available.

## Open Question

- TOTP app, emailed code, or both? Emailed codes would need an email address on the account and mocked delivery.
