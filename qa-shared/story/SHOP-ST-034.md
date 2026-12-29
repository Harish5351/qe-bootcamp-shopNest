# SHOP-ST-034: Email Verification on Signup

**User Story:** As a product owner, I want new accounts to verify their email, so that fake or bot account creation is reduced.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-034](https://bootcamp2.spurquality.com/story-details/SNHE-ST-034)
- **PRD ID:** SHOP-ST-034 (FRS/PRD v1.5, section 6.25)
- **PRD epic:** SHOP-EP-003 Account, Identity & Security
- **Implementation status:** Backlog

## Functional Requirements

- Signup gains a required Email field.
- Signup generates a mocked verification link or code and marks the account as unverified.
- The account is confirmed through **/verify-email?token=...** or a code-entry screen.
- Users can request a new verification token.

## Layers Touched

Frontend (Email field, verification screen, unverified banner) and backend (email and status on the user, token generation and validation).

## Acceptance Criteria

- **AC1:** Given a new signup, when the account is created, then it is unverified and is never silently marked as verified.
- **AC2:** Given a valid link or code, when the user submits it, then the account is marked verified and this is confirmed to the user.
- **AC3:** Given an expired or invalid token, when it is used, then a clear error and an option to resend are shown.
- **AC4:** Given unverified accounts are blocked by design, when such a user logs in, then a "please verify your email" error is shown, distinct from invalid credentials.

## Decision Needed Before Implementation

- Are unverified accounts blocked from logging in, or allowed in with a persistent "please verify your email" banner?
