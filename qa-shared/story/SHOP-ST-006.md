# SHOP-ST-006: User Login / Logout

**User Story:** As a registered user, I want to log in and out, so that the app recognizes my identity.

**Status:** Implemented (Ready To Test)

## Reference

- **SpurQuality:** [SNHE-ST-006](https://bootcamp2.spurquality.com/story-details/SNHE-ST-006)
- **PRD ID:** SHOP-ST-006 (FRS/PRD v1.5, section 4.5)
- **PRD epic:** SHOP-EP-003 Account, Identity & Security
- **Implementation status:** Implemented

## Functional Requirements

- Route **/login** (login-page) has username (login-username), password (login-password) and submit (login-submit).
- Submitting calls POST /api/auth/login with { username, password }.
- On success, { id, username, token } is stored in localStorage under "user" and the app navigates to /.
- On failure, login-error shows the server's message.
- When logged in, the nav bar replaces Sign up and Login with the username (nav-username) and a Logout button (nav-logout).
- Logout clears the stored user and redirects to /login.

## API Behavior

| Condition | Response |
|---|---|
| Valid credentials | 200 { id, username, token } |
| Missing field | 400 "Username and password are required" |
| Wrong credentials | 401 "Invalid username or password" |

## Test Data

Seed demo accounts: testuser / Test@123 and demo / Demo@123.

## Business Rules and Limitations

- The token is a mock (mock-token-{id}), not real security.
- Cart and checkout are open to guests. The cart belongs to the browser's sessionId, so login and logout do not change its contents.
- The PRD says the token is never sent and gates nothing. The current build does send it, and uses it for My Orders and for submitting reviews.

## Layers Touched

Frontend (Login form, nav bar auth state, logout) and backend (POST /api/auth/login).

## Acceptance Criteria

- **AC1:** Given valid credentials (testuser / Test@123), when the user logs in, then the nav bar shows "testuser" and Logout.
- **AC2:** Given wrong credentials, when the user submits, then "Invalid username or password" is shown and the user stays on the Login page.
- **AC3:** Given a logged-in user, when they click Logout, then the session is cleared and the nav bar returns to Sign up and Login.
