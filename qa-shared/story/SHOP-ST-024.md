# SHOP-ST-024: Product Variants (Size / Color / Configuration)

**User Story:** As a shopper, I want to select a specific variant of a product, such as storage size or color, so that I buy the exact configuration I want.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-024](https://bootcamp2.spurquality.com/story-details/SNHE-ST-024)
- **PRD ID:** SHOP-ST-024 (FRS/PRD v1.5, section 6.15)
- **PRD epic:** SHOP-EP-002 Product Catalog & Discovery
- **Implementation status:** Backlog

## Functional Requirements

- Products may define variant attributes, for example Storage (128GB, 256GB) and Color (Black, Silver).
- Each combination has its own price, either absolute or as a difference from the base price.
- The Product Detail page shows variant selectors, and the displayed price updates with the selection.
- Cart lines show the chosen variant with the product name, for example "iPhone 15 - 256GB / Black".

## Business Rules

- Add to Cart is disabled until a variant is chosen, if the product has variants.
- Different variants of the same product are separate cart lines.
- Products without variants behave as they do today.

## Layers Touched

Frontend (variant selector, price update, cart display) and backend (variant data and pricing, cart lines keyed by product and variant).

## Acceptance Criteria

- **AC1:** Given a product with variants, when its detail page opens, then selectors are shown and Add to Cart is disabled until a variant is chosen.
- **AC2:** Given a product with variants, when the shopper selects a different one, then the displayed price updates before it is added to the cart.
- **AC3:** Given "iPhone 15 - 128GB" is in the cart, when "iPhone 15 - 256GB" is added, then there are two separate cart lines.
- **AC4:** Given a product without variants, when it is viewed, then no selector is shown and it is added to the cart as today.
