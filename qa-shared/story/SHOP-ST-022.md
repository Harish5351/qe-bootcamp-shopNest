# SHOP-ST-022: Inventory / Stock Limits

**User Story:** As a shopper, I want to see when a product is out of stock, so that I don't try to buy something unavailable.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-022](https://bootcamp2.spurquality.com/story-details/SNHE-ST-022)
- **PRD ID:** SHOP-ST-022 (FRS/PRD v1.5, section 6.13)
- **PRD epic:** SHOP-EP-002 Product Catalog & Discovery
- **Implementation status:** Backlog

## Functional Requirements

- Each product gains a server-side stock quantity.
- When stock is 0 or below, product cards and the detail page show "Out of stock" and disable Add to Cart.
- When stock is low, for example below 5, "Only N left" is shown.
- POST /api/cart/:sessionId/add returns 400 when the request would exceed stock.
- Placing an order reduces stock for each purchased product.

## Business Rules

- The stock check includes units of the product already in the cart.
- Stock is reduced atomically with order creation. Relying on the app's single in-memory process is an accepted simplification.

## Layers Touched

Frontend (stock indicators, disabled button) and backend (stock field, add-to-cart check, checkout decrement).

## Acceptance Criteria

- **AC1:** Given a product with stock 0, when it is viewed on the grid or detail page, then "Out of stock" is shown and Add to Cart is disabled.
- **AC2:** Given limited stock, when the shopper tries to add more units than are available, then the request is rejected with a clear error.
- **AC3:** Given an order, when it completes, then each product's stock falls by the quantity bought.
- **AC4:** Given a product with 3 units left, when it is viewed, then "Only 3 left" is shown.
