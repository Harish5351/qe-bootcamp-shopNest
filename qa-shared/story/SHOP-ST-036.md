# SHOP-ST-036: Social / OAuth Login

**User Story:** As a user, I want to log in with an existing Google (or similar) account, so that I don't need to create a new password.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-036](https://bootcamp2.spurquality.com/story-details/SNHE-ST-036)
- **PRD ID:** SHOP-ST-036 (FRS/PRD v1.5, section 6.27)
- **PRD epic:** SHOP-EP-003 Account, Identity & Security
- **Implementation status:** Backlog

## Functional Requirements

- Login and Signup gain a "Continue with Google" (or chosen provider) button using standard OAuth2/OIDC.
- A first-time OAuth login creates a ShopNest account without a separate password, linked by the provider's unique user ID and verified email.

## Business Rules

- Later logins with the same provider account reuse the same ShopNest account.
- If an OAuth account's username collides with a local account, they must be explicitly linked or disambiguated, never silently overwritten.

## Layers Touched

Frontend (provider button) and backend (OAuth callback, account creation and linking).

## Acceptance Criteria

- **AC1:** Given the provider's consent flow, when the user completes it, then they are logged in and their name appears in the nav bar.
- **AC2:** Given a user has logged in with a provider before, when they do so again, then the same ShopNest account is used and no duplicate is created.
- **AC3:** Given the consent screen, when the user cancels, then they return to Login with no account created and no stuck or error state.

## Open Question

- On a username collision, should the accounts be linked or kept separate?
