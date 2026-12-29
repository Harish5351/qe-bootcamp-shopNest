# SHOP-ST-021: Sorting & Price Filtering

**User Story:** As a shopper, I want to sort and filter products by price, so that I can find items within my budget quickly.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-021](https://bootcamp2.spurquality.com/story-details/SNHE-ST-021)
- **PRD ID:** SHOP-ST-021 (FRS/PRD v1.5, section 6.12)
- **PRD epic:** SHOP-EP-002 Product Catalog & Discovery
- **Implementation status:** Backlog

## Functional Requirements

- The Home page gains a sort control, for example Price: Low to High, Price: High to Low and Name A-Z.
- The Home page gains a price range filter with minimum and maximum.
- GET /api/products gains optional sort, minPrice and maxPrice parameters. Sorting and filtering happen on the server.
- Selections sync to the URL, so views can be shared and bookmarked.

## Business Rules

- Sort and price range combine with the category filter.

## Layers Touched

Frontend (sort dropdown, price inputs, URL sync) and backend (extended GET /api/products).

## Acceptance Criteria

- **AC1:** Given the product grid, when the shopper selects "Price: Low to High", then products are ordered from cheapest to most expensive.
- **AC2:** Given the product grid, when the shopper sets a range of $300 to $900, then only products in that range are shown.
- **AC3:** Given a category, price range and sort order, when all are active, then they apply together correctly.
- **AC4:** Given a URL with sort and price parameters, when it is opened directly, then they are applied on load.
