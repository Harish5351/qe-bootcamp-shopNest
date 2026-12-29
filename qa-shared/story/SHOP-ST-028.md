# SHOP-ST-028: Catalog Pagination / Infinite Scroll

**User Story:** As a shopper, I want to page or scroll through a large catalog smoothly, so that performance stays good as the product count grows.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-028](https://bootcamp2.spurquality.com/story-details/SNHE-ST-028)
- **PRD ID:** SHOP-ST-028 (FRS/PRD v1.5, section 6.19)
- **PRD epic:** SHOP-EP-002 Product Catalog & Discovery
- **Implementation status:** Backlog

## Functional Requirements

- GET /api/products gains optional page and pageSize parameters.
- The response includes a total item count. The endpoint returns a plain array today, so existing consumers must be considered.
- The Home page shows numbered pagination or a "load more" pattern when the catalog exceeds one page, for example more than 24 products.

## Business Rules

- Pagination combines with category filtering. Changing category resets to page 1.

## Layers Touched

Frontend (pagination or load-more controls) and backend (extended GET /api/products).

## Acceptance Criteria

- **AC1:** Given a catalog larger than one page, when the Home page loads, then only pageSize products are shown with a visible control to see more.
- **AC2:** Given the shopper is on page 2 or later, when they change category, then page 1 of the new results is shown.
- **AC3:** Given today's 8 products, when the Home page loads, then no pagination controls are shown.

## Open Question

- Numbered pagination or infinite scroll?
