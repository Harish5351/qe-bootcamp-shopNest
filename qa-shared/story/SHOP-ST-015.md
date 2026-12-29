# SHOP-ST-015: Password Reset / Forgot Password

**User Story:** As a user who forgot their password, I want to reset it myself, so that I can regain access to my account without contacting support.

**Status:** Implemented (Ready To Test)

## Reference

- **SpurQuality:** [SNHE-ST-015](https://bootcamp2.spurquality.com/story-details/SNHE-ST-015)
- **PRD ID:** SHOP-ST-015 (FRS/PRD v1.5, section 6.6)
- **PRD epic:** SHOP-EP-003 Account, Identity & Security
- **Implementation status:** Implemented on main. The PRD still lists it as backlog.

## Functional Requirements

- The Login page has a "Forgot password?" link (login-forgot-password) to **/forgot-password**.
- Submitting a username generates a mocked reset token. There is no email delivery, so the token is logged and returned where testers can see it.
- **/reset-password?token=...** accepts a new password (reset-new-password) and confirmation (reset-confirm-password), and updates the account if the token is valid.

## API Endpoints

| Method | Endpoint | Body | Success | Errors |
|---|---|---|---|---|
| POST | /api/auth/forgot-password | { username } | 200 { message, resetToken, resetLink } | 400 "Username is required" |
| POST | /api/auth/reset-password | { token, newPassword } | 200 { message } | 400 for a missing field, or an invalid, expired or used token |

## Business Rules and Limitations

- Tokens are single-use and expire after a defined window. The PRD gives 1 hour as an example.
- An unknown username gets the same generic response as a real one, so accounts cannot be enumerated.
- The PRD mentions username or email. The current build accepts a username only, because accounts have no email field.
- Passwords remain in plain text, consistent with the current architecture.

## Layers Touched

Frontend (forgot and reset password forms) and backend (two endpoints and token tracking).

## Acceptance Criteria

- **AC1:** Given a valid username, when the user submits "Forgot password?", then a reset token is generated and a confirmation message is shown.
- **AC2:** Given a valid, unexpired token, when the user submits a new password, then it is updated and the user can log in with it immediately.
- **AC3:** Given an expired or already-used token, when the user submits, then a clear error is shown and the password does not change.
- **AC4:** Given a username that does not exist, when a reset is requested, then the same generic confirmation is shown.
