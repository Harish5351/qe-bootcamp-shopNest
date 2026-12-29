# SHOP-ST-027: Related / Recommended Products

**User Story:** As a shopper, I want to see related products on a product's detail page, so that I can discover other relevant items.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-027](https://bootcamp2.spurquality.com/story-details/SNHE-ST-027)
- **PRD ID:** SHOP-ST-027 (FRS/PRD v1.5, section 6.18)
- **PRD epic:** SHOP-EP-002 Product Catalog & Discovery
- **Implementation status:** Backlog

## Functional Requirements

- The Product Detail page shows a "You may also like" rail of other products in the same category.

## Business Rules

- The current product is always excluded.
- If few alternatives exist, only those available are shown.

## Layers Touched

Frontend (rail and exclusion logic) and backend (reuse GET /api/products?category=, or add GET /api/products/:id/related if server-side logic is preferred).

## Acceptance Criteria

- **AC1:** Given a phone's detail page, when the rail is shown, then it contains only other phones, never laptops or monitors.
- **AC2:** Given any product's detail page, when the rail is shown, then the current product is not in it.
- **AC3:** Given fewer same-category products than the target number, when the rail is shown, then only the available ones appear, with no errors or placeholders.
