# SHOP-ST-004: Product Detail View

**User Story:** As a shopper, I want to view full details of a single product, so that I can decide whether to buy it.

**Status:** Implemented (Ready To Test)

## Reference

- **SpurQuality:** [SNHE-ST-004](https://bootcamp2.spurquality.com/story-details/SNHE-ST-004)
- **PRD ID:** SHOP-ST-004 (FRS/PRD v1.5, section 4.3)
- **PRD epic:** SHOP-EP-002 Product Catalog & Discovery
- **Implementation status:** Implemented

## Functional Requirements

- Route **/product/:id** (product-detail-page) fetches GET /api/products/:id.
- The page shows the image, name, full description, price and an Add to cart button (pdp-add-to-cart).
- "Loading..." is shown while the request is pending.
- A "Back to products" link returns to /.
- Adding to the cart shows a "Product added to cart!" toast that auto-dismisses after 1.2 seconds, and plays the fly-to-cart animation.

## Known Limitation

- For a product ID that does not exist, the API returns 404 and the page shows no "not found" message (PRD Known Limitation 6).

## Layers Touched

Frontend (Product Detail page, Add to cart, toast and animation) and backend (GET /api/products/:id, POST /api/cart/:sessionId/add).

## Acceptance Criteria

- **AC1:** Given product 1 exists, when the shopper opens /product/1, then "Samsung Galaxy S24", its description and "$799" are shown.
- **AC2:** Given product 999 does not exist, when the shopper opens /product/999, then no product content and no error message are shown.
- **AC3:** Given a product's detail page, when the shopper clicks "Add to cart", then exactly one unit is added and the toast and fly-to-cart animation appear.
