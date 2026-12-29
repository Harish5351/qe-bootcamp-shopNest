# SHOP-ST-026: Recently Viewed Products

**User Story:** As a shopper, I want to see products I recently looked at, so that I can quickly return to them.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-026](https://bootcamp2.spurquality.com/story-details/SNHE-ST-026)
- **PRD ID:** SHOP-ST-026 (FRS/PRD v1.5, section 6.17)
- **PRD epic:** SHOP-EP-002 Product Catalog & Discovery
- **Implementation status:** Backlog

## Functional Requirements

- Opening a Product Detail page records the product in a client-side list, for example in localStorage.
- A "Recently viewed" rail shows the list on the Home page and/or Product Detail page.

## Business Rules

- The most recent product comes first.
- Each product appears only once.
- The list has a defined maximum length, for example 8.

## Layers Touched

Frontend only.

## Acceptance Criteria

- **AC1:** Given products 1, 2 and 3 are viewed in that order, when the rail is shown, then its order is 3, 2, 1.
- **AC2:** Given product 1 is already in the list, when it is viewed again, then it moves to the front without a duplicate.
- **AC3:** Given the list is full, when a new product is viewed, then the oldest entry is dropped and the maximum is not exceeded.
- **AC4:** Given a populated list, when browser local storage is cleared, then the list is empty.
