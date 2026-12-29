# SHOP-ST-019: Order Confirmation Notification Hook

**User Story:** As a shopper, I want confirmation that my order was received, so that I have reassurance beyond the on-screen confirmation page.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-019](https://bootcamp2.spurquality.com/story-details/SNHE-ST-019)
- **PRD ID:** SHOP-ST-019 (FRS/PRD v1.5, section 6.10)
- **PRD epic:** SHOP-EP-006 Order Management & Fulfillment
- **Implementation status:** Backlog

## Functional Requirements

- Successful checkout fires a mocked, logged "confirmation sent" event.
- The confirmation page shows an acknowledgment, for example "A confirmation has been sent".
- The event can be verified through a test hook, such as an in-memory notification log endpoint.

## Business Rules

- Exactly one notification fires per completed order.
- Failed checkouts do not fire a notification.

## Layers Touched

Frontend (acknowledgment message) and backend (notification event and log).

## Acceptance Criteria

- **AC1:** Given a valid checkout, when the order completes, then exactly one notification event is logged and can be verified through the test hook.
- **AC2:** Given a completed order, when the Order Confirmation page is refreshed, then no second event fires.
- **AC3:** Given a failed checkout, such as an invalid coupon, when it is submitted, then no notification event fires.

## Out of Scope

- Sending real email.
