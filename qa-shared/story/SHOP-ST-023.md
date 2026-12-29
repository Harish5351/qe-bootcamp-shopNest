# SHOP-ST-023: Multi-Coupon Rules Engine

**User Story:** As a product owner, I want coupons to support expiry, minimum order value, and usage limits, so that promotions can be run safely without manual code changes per campaign.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-023](https://bootcamp2.spurquality.com/story-details/SNHE-ST-023)
- **PRD ID:** SHOP-ST-023 (FRS/PRD v1.5, section 6.14)
- **PRD epic:** SHOP-EP-005 Checkout, Payments & Promotions
- **Implementation status:** Backlog. Extends SHOP-ST-009.

## Functional Requirements

- Replace the hard-coded coupon map with coupon records: { code, discountRate, expiresAt, minOrderValue, maxUsesPerUser, category }.
- Track coupon usage per user.

## Rejection Rules

| Condition | Message |
|---|---|
| Unknown code | "Invalid coupon code" |
| Expired | "This coupon has expired" |
| Subtotal below minimum | "Order must be at least $X to use this code" |
| User has reached the usage limit | "You've already used this coupon" |
| No cart items in the coupon's category | Distinct message, wording to be defined |

## Business Rules

- SAVE10 and SAVE20 become records with no restrictions, so their current behavior does not change.

## Layers Touched

Frontend (new messages in the existing checkout error display) and backend (rules engine, usage tracking).

## Acceptance Criteria

- **AC1:** Given the new engine, when SAVE10 is applied, then it gives 10% off with no restrictions, as today.
- **AC2:** Given a coupon with a minimum order value, when the subtotal is below it, then checkout is rejected with "Order must be at least $X to use this code".
- **AC3:** Given an expired coupon, when it is applied, then "This coupon has expired" is shown, distinct from "Invalid coupon code".
- **AC4:** Given a coupon limited to N uses per user, when a user applies it for the N+1th time, then "You've already used this coupon" is shown.

## Open Question

- How do per-user limits apply to guests, who have no user ID?
