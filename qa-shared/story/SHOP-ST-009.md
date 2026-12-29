# SHOP-ST-009: Coupon / Discount Codes

**User Story:** As a shopper, I want to apply a coupon code at checkout, so that I get a discount on my order.

**Status:** Implemented (Ready To Test)

## Reference

- **SpurQuality:** [SNHE-ST-009](https://bootcamp2.spurquality.com/story-details/SNHE-ST-009)
- **PRD ID:** SHOP-ST-009 (FRS/PRD v1.5, section 4.9)
- **PRD epic:** SHOP-EP-005 Checkout, Payments & Promotions
- **Implementation status:** Implemented
- **Related story:** Sub-capability of SHOP-ST-008 Checkout, tracked separately because its business rule is tested separately. SHOP-ST-023 extends it.

## Coupon Rules

| Code | Result |
|---|---|
| SAVE10 | 10% off the subtotal |
| SAVE20 | 20% off the subtotal |
| Blank | No discount |
| Anything else | 400 "Invalid coupon code" |

## Business Rules

- Codes are case-insensitive.
- The total is rounded to 2 decimal places.
- One coupon applies per order, with no stacking.
- There is no expiry, minimum order value or usage limit.

## Layers Touched

Frontend (coupon-input on Checkout) and backend (discount calculation in POST /api/cart/:sessionId/checkout).

## Acceptance Criteria

- **AC1:** Given a $799 cart, when SAVE10 is applied, then the total is $719.1.
- **AC2:** Given a $799 cart, when SAVE20 is applied, then the total is $639.2.
- **AC3:** Given a cart, when lowercase save10 is applied, then the result is identical to SAVE10.
- **AC4:** Given an unrecognized code such as BADCODE, when the shopper submits, then the code is rejected and no order is placed.
