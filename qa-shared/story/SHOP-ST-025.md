# SHOP-ST-025: Product Comparison Tool

**User Story:** As a shopper, I want to select multiple products and compare their specs side by side, so that I can decide which to buy.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-025](https://bootcamp2.spurquality.com/story-details/SNHE-ST-025)
- **PRD ID:** SHOP-ST-025 (FRS/PRD v1.5, section 6.16)
- **PRD epic:** SHOP-EP-002 Product Catalog & Discovery
- **Implementation status:** Backlog

## Functional Requirements

- A "Compare" control on product cards and the detail page adds a product to a comparison tray.
- The **/compare** page shows a table with one column per product, covering name, price, category and description.
- Products can be removed individually, and the tray can be cleared.

## Business Rules

- The tray has a defined maximum, for example 4 products.
- The selection lasts for the session only and is independent of the cart and wishlist.

## Layers Touched

Frontend only, using the existing product endpoints.

## Acceptance Criteria

- **AC1:** Given two or more products are selected, when the shopper opens the comparison view, then one column per product is shown.
- **AC2:** Given the tray is at its maximum, when the shopper tries to add another product, then a message is shown and it is not added.
- **AC3:** Given products in the tray, when one is removed, then the table updates immediately.
- **AC4:** Given products in the tray, when it is cleared, then /compare returns to its empty state.
