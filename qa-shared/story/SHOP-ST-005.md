# SHOP-ST-005: User Signup

**User Story:** As a visitor, I want to create an account, so that I can log in as a named user.

**Status:** Implemented (Ready To Test)

## Reference

- **SpurQuality:** [SNHE-ST-005](https://bootcamp2.spurquality.com/story-details/SNHE-ST-005)
- **PRD ID:** SHOP-ST-005 (FRS/PRD v1.5, section 4.4)
- **PRD epic:** SHOP-EP-003 Account, Identity & Security
- **Implementation status:** Implemented

## Functional Requirements

- Route **/signup** (signup-page) has username (signup-username), password (signup-password) and submit (signup-submit).
- Submitting calls POST /api/auth/signup with { username, password }.
- On success, signup-success shows "Account created! Redirecting to login..." and the app navigates to /login after 1.2 seconds.
- On failure, signup-error shows the server's message.

## API Behavior

| Condition | Response |
|---|---|
| New username and password | 201 { id, username } |
| Missing username or password | 400 "Username and password are required" |
| Username already taken | 409 "Username already exists" |

## Business Rules and Limitations

- New users receive the next incrementing numeric ID.
- Accounts are held in memory and lost on server restart.
- Passwords are stored and compared in plain text. This is acceptable only for this practice app.

## Layers Touched

Frontend (Signup form, success and error states, redirect) and backend (POST /api/auth/signup, duplicate check, in-memory user store).

## Acceptance Criteria

- **AC1:** Given a new username, when the visitor signs up, then the account is created and the app redirects to Login after about 1.2 seconds.
- **AC2:** Given an existing username such as testuser, when the visitor signs up, then "Username already exists" is shown.
- **AC3:** Given either field is empty, when the visitor submits, then "Username and password are required" is shown.
