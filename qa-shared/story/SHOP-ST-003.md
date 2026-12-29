# SHOP-ST-003: Product Catalog Browsing

**User Story:** As a shopper, I want to view all products and filter by category, so that I can find items I'm interested in.

**Status:** Implemented (Ready To Test)

## Reference

- **SpurQuality:** [SNHE-ST-003](https://bootcamp2.spurquality.com/story-details/SNHE-ST-003)
- **PRD ID:** SHOP-ST-003 (FRS/PRD v1.5, section 4.2)
- **PRD epic:** SHOP-EP-002 Product Catalog & Discovery
- **Implementation status:** Implemented

## Functional Requirements

- The Home page (/, home-page) loads all products through GET /api/products.
- Sidebar buttons (filter-all, filter-phones, filter-laptops, filter-monitors) call GET /api/products?category={key} and sync the selection to the URL, so filtered views can be shared and bookmarked.
- Footer links open pre-filtered category URLs.
- Each product card (product-{id}) shows the image, name, price and an Add to cart button (add-to-cart-{id}). The image and name link to the detail page.

## Test Data: Seed Catalog

| ID | Name | Category | Price |
|---|---|---|---|
| 1 | Samsung Galaxy S24 | phones | $799 |
| 2 | iPhone 15 | phones | $999 |
| 3 | Nokia Edge | phones | $299 |
| 4 | Dell Inspiron 15 | laptops | $899 |
| 5 | MacBook Pro 14 | laptops | $1999 |
| 6 | Lenovo ThinkPad | laptops | $1099 |
| 7 | Apple Monitor 24 | monitors | $399 |
| 8 | Dell UltraSharp 27 | monitors | $449 |

## Layers Touched

Frontend (Home page, category sidebar, product grid, URL sync) and backend (GET /api/products with the category parameter).

## Acceptance Criteria

- **AC1:** Given no query parameter, when the shopper opens /, then all 8 products are shown.
- **AC2:** Given the Home page, when the shopper selects a category, then only that category's products are shown and its filter button is highlighted.
- **AC3:** Given the URL /?category=laptops, when it is opened directly, then the Laptops filter is pre-selected and 3 laptops are shown.
- **AC4:** Given a product card, when the shopper clicks its image or name, then /product/{id} opens.
