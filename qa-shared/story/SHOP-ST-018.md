# SHOP-ST-018: Saved Shipping Addresses

**User Story:** As a registered shopper, I want to save a shipping address, so that I don't have to retype it every time I check out.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-018](https://bootcamp2.spurquality.com/story-details/SNHE-ST-018)
- **PRD ID:** SHOP-ST-018 (FRS/PRD v1.5, section 6.9)
- **PRD epic:** SHOP-EP-003 Account, Identity & Security
- **Implementation status:** Backlog

## Functional Requirements

- A logged-in user can save one or more named addresses, such as "Home" or "Office", from an account page or from checkout ("Save this address").
- Checkout shows an address picker to logged-in users with at least one saved address.
- Selecting an address pre-fills Full Name, Country and City. Manual entry remains available.
- Users can delete saved addresses.

## Proposed API Endpoints

- GET, POST and DELETE on /api/users/:id/addresses

## Business Rules

- Orders store a snapshot of the address at purchase, not a live reference. Orders do not store shipping information today, so this story must add it.
- Addresses are linked to the user's ID.

## Layers Touched

Frontend (address book, checkout picker) and backend (address endpoints, order address snapshot).

## Acceptance Criteria

- **AC1:** Given a logged-in user, when they save an address during checkout, then it can be selected at the next checkout.
- **AC2:** Given a saved address, when it is selected at checkout, then the relevant fields are pre-filled correctly.
- **AC3:** Given an address used by a past order, when it is deleted, then it can no longer be selected and the order's shipping information is unchanged.
- **AC4:** Given a guest, when they check out, then no address picker is shown and details are entered manually.
