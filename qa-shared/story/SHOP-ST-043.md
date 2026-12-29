# SHOP-ST-043: Newsletter Signup

**User Story:** As a visitor, I want to subscribe to a newsletter, so that I hear about new products and promotions.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-043](https://bootcamp2.spurquality.com/story-details/SNHE-ST-043)
- **PRD ID:** SHOP-ST-043 (FRS/PRD v1.5, section 6.34)
- **PRD epic:** SHOP-EP-007 Customer Engagement & Retention
- **Implementation status:** Backlog

## Functional Requirements

- An email-only subscribe form appears in the footer and/or a dedicated section. No account is required.
- POST /api/newsletter/subscribe stores the email as a subscriber.
- An unsubscribe path is documented, even if it is a simple mocked link.

## Business Rules

- Subscribing the same email twice creates no duplicate and shows no error.
- The email is validated in the browser before any API call.

## Layers Touched

Frontend (subscribe form) and backend (subscribe endpoint, subscriber store).

## Acceptance Criteria

- **AC1:** Given a valid new email, when the visitor subscribes, then a confirmation is shown and the email is added to the subscriber list.
- **AC2:** Given an already subscribed email, when it is submitted again, then the same confirmation is shown, not an error.
- **AC3:** Given an empty or malformed email, when it is submitted, then a clear inline error is shown and no API call is made.

## Out of Scope

- Sending real newsletter emails.
