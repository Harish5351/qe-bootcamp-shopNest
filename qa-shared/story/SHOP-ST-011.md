# SHOP-ST-011: Cart Quantity Adjustment in UI

**User Story:** As a shopper, I want to change an item's quantity directly in my cart, so that I don't have to remove and re-add it just to buy more or less.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-011](https://bootcamp2.spurquality.com/story-details/SNHE-ST-011)
- **PRD ID:** SHOP-ST-011 (FRS/PRD v1.5, section 6.2)
- **PRD epic:** SHOP-EP-004 Cart & Wishlist
- **Implementation status:** Backlog. The backend endpoint already exists.

## Functional Requirements

- Each cart line gains a quantity stepper (- and + buttons) or numeric input (cart-qty-{productId}).
- Changes call the existing POST /api/cart/:sessionId/update with { productId, quantity }.
- The line total and cart total update immediately, using the same event-driven sync as add and remove.

## Business Rules

- Setting the quantity to 0 or below removes the line, consistent with existing server behavior.

## Layers Touched

Frontend only. The endpoint needs no changes.

## Acceptance Criteria

- **AC1:** Given a cart line, when the shopper increases its quantity, then the line total and cart total update without a page reload.
- **AC2:** Given a cart line, when its quantity is decreased to 0, then the line is removed, as if Remove had been clicked.
- **AC3:** Given any quantity change, when it completes, then the nav cart badge immediately shows the new total quantity.
