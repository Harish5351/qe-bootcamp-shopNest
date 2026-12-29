# SHOP-ST-041: Abandoned Cart Reminder

**User Story:** As a product owner, I want to remind shoppers who leave items in their cart, so that we recover more sales.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-041](https://bootcamp2.spurquality.com/story-details/SNHE-ST-041)
- **PRD ID:** SHOP-ST-041 (FRS/PRD v1.5, section 6.32)
- **PRD epic:** SHOP-EP-007 Customer Engagement & Retention
- **Implementation status:** Backlog

## Functional Requirements

- If a cart has items and no checkout occurs within a defined inactivity period, for example 24 hours, a mocked, logged "reminder sent" event fires.
- The event can be verified through a test hook or log.

## Business Rules

- A reminder fires at most once per abandoned cart within a cooldown period.
- Carts are held in memory, so a server restart clears them and any pending reminders.

## Layers Touched

Backend only. No new UI is needed.

## Acceptance Criteria

- **AC1:** Given a cart with items, when it is untouched past the threshold, then exactly one reminder event fires and can be verified through the test hook or log.
- **AC2:** Given a cart with items, when checkout completes before the threshold, then no reminder fires.
- **AC3:** Given a reminder has fired, when the same cart is inactive again within the cooldown, then no duplicate fires.

## Test Note

- The threshold and cooldown should be configurable, so tests do not need to wait 24 hours.

## Out of Scope

- Sending real email.
