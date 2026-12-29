# SHOP-ST-029: Gift Cards & Store Credit

**User Story:** As a shopper, I want to redeem a gift card or store credit at checkout, so that I can pay partially or fully without a card.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-029](https://bootcamp2.spurquality.com/story-details/SNHE-ST-029)
- **PRD ID:** SHOP-ST-029 (FRS/PRD v1.5, section 6.20)
- **PRD epic:** SHOP-EP-005 Checkout, Payments & Promotions
- **Implementation status:** Backlog

## Functional Requirements

- Each gift card has a unique code and a remaining balance.
- Checkout gains a "Gift card code" field, separate from the coupon field.
- Redeeming a card reduces the order total and the card's balance by the amount applied.
- Invalid, unknown or exhausted codes show a clear inline error.

## Business Rules

- The order total never goes below $0.
- A coupon and gift card can apply to the same order. The order of operations must be documented, for example coupon first, then gift card on the discounted total.

## Layers Touched

Frontend (gift card field) and backend (balance store, redemption in checkout).

## Acceptance Criteria

- **AC1:** Given a balance greater than the order total, when the card is applied, then the order is paid in full and the remaining balance stays on the card.
- **AC2:** Given a balance less than the order total, when the card is applied, then the total falls by exactly that balance and the rest is still due.
- **AC3:** Given an unknown code, when it is applied, then an error is shown and the total does not change.
- **AC4:** Given a card with a $0 balance, when it is applied, then it is rejected as invalid or exhausted.

## Open Question

- How is store credit issued and identified? The PRD specifies only gift card codes.
