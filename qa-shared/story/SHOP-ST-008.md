# SHOP-ST-008: Checkout & Order Placement

**User Story:** As a shopper, I want to enter shipping and payment details and place an order, so that I can complete my purchase.

**Status:** Implemented (Ready To Test)

## Reference

- **SpurQuality:** [SNHE-ST-008](https://bootcamp2.spurquality.com/story-details/SNHE-ST-008)
- **PRD ID:** SHOP-ST-008 (FRS/PRD v1.5, section 4.8)
- **PRD epic:** SHOP-EP-005 Checkout, Payments & Promotions
- **Implementation status:** Implemented

## Form Fields (/checkout, checkout-page)

| Field | Test ID | Required |
|---|---|---|
| Full Name | checkout-name | Yes |
| Country | checkout-country | Yes |
| City | checkout-city | Yes |
| Card Number | checkout-card | Yes |
| Exp. Month | checkout-month | Yes |
| Exp. Year | checkout-year | Yes |
| Coupon | coupon-input | No |

## Functional Requirements

- If a required field is empty, checkout-error shows "Please fill in all required fields".
- With spaces removed, the card number must be 12 to 19 digits. Otherwise the error is "Card number must be 12-19 digits".
- Place Order (place-order) calls POST /api/cart/:sessionId/checkout with { coupon }.
- The server calculates the subtotal, applies any discount, generates an order ID starting with ORD-, empties the cart and returns the order totals.
- On success, order-confirmation shows the order ID (order-id), shipping summary and total paid (order-total). The nav cart badge resets to 0.
- On failure, checkout-error shows the server's message and the cart is kept.

## Business Rules and Limitations

- No real payment is processed.
- Expiry month and year must be filled in, but their values are not validated. There is no CVV field.
- /checkout can be opened directly with an empty cart. Placing the order then fails with 400 "Cart is empty".

## Layers Touched

Frontend (Checkout form, validation, confirmation) and backend (POST /api/cart/:sessionId/checkout).

## Acceptance Criteria

- **AC1:** Given a required field is missing, when the shopper submits, then "Please fill in all required fields" is shown and the API is not called.
- **AC2:** Given an 11-digit card number, when the shopper submits, then "Card number must be 12-19 digits" is shown.
- **AC3:** Given a valid order with no coupon, when it is placed, then the full subtotal is charged and the cart is cleared.
- **AC4:** Given a valid form with an invalid coupon, when the shopper submits, then "Invalid coupon code" is shown and the cart is unchanged.
