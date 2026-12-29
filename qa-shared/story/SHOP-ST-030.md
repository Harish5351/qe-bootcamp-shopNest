# SHOP-ST-030: Multiple Shipping Options

**User Story:** As a shopper, I want to choose a shipping speed at checkout, so that I can trade off cost against delivery time.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-030](https://bootcamp2.spurquality.com/story-details/SNHE-ST-030)
- **PRD ID:** SHOP-ST-030 (FRS/PRD v1.5, section 6.21)
- **PRD epic:** SHOP-EP-005 Checkout, Payments & Promotions
- **Implementation status:** Backlog

## Functional Requirements

- Checkout gains a required shipping method selector, for example Standard (free or low cost) and Express (higher cost).
- Each option shows its cost and estimated delivery window.
- The server adds the shipping cost to the order total.
- Order confirmation shows the shipping method and cost as a separate line.

## Business Rules

- Shipping is added after coupon and gift card discounts on the product subtotal.

## Layers Touched

Frontend (method selector, itemized confirmation) and backend (shipping cost table, total calculation).

## Acceptance Criteria

- **AC1:** Given the checkout page, when the shopper switches between Standard and Express, then the displayed and charged totals change accordingly.
- **AC2:** Given a completed order, when the confirmation is shown, then subtotal, discount, shipping cost and final total are separate lines.
- **AC3:** Given no shipping method is selected, when the shopper tries to place the order, then it cannot be submitted, following the existing required-field pattern.

## Open Question

- What are the exact shipping costs and delivery windows?
