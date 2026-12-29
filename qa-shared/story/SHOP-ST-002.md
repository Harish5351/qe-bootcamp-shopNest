# SHOP-ST-002: Wishlist - Save Products for Later

**User Story:** As a shopper browsing ShopNest, I want to save products to a wishlist and move them to my cart later, so that I don't lose track of items I'm interested in but not ready to buy yet.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-002](https://bootcamp2.spurquality.com/story-details/SNHE-ST-002)
- **PRD ID:** SHOP-ST-002 (FRS/PRD v1.5, section 6.1)
- **PRD epic:** SHOP-EP-004 Cart & Wishlist
- **Implementation status:** Not on main. The PRD cites in-progress work on a feature/wishlist branch, but that branch is not present in the current repository.

## Background

Mirrors the existing cart: no login required, tracked by the anonymous sessionId in localStorage, and held in server memory per session. It is cleared on server restart and not shared across devices or browsers.

## Functional Requirements

1. Add or remove a product with a heart-icon toggle on the Home product grid.
2. Add or remove a product with a labeled button on the Product Detail page.
3. View all wishlisted products on a dedicated Wishlist page.
4. Remove an item directly from the Wishlist page.
5. Move an item to the cart, which adds it to the cart and removes it from the wishlist in one action.
6. Show an empty-state message when the wishlist has no items.
7. Provide wishlist entry points in the nav bar and footer.

## API Endpoints

| Method | Endpoint | Body | Success (200) | Error |
|---|---|---|---|---|
| GET | /api/wishlist/:sessionId | None | { items: Product[] } | None |
| POST | /api/wishlist/:sessionId/add | { productId } | { items: Product[] } | 400 { error: "Product not found" } |
| POST | /api/wishlist/:sessionId/remove | { productId } | { items: Product[] } | None (idempotent) |

Product shape: { id, name, category, price, description, image }

## Business Rules

- **BR1:** Adding a product already in the wishlist does not create a duplicate.
- **BR2:** Adding a non-existent productId returns 400 "Product not found" and leaves the wishlist unchanged.
- **BR3:** Removing a productId that is not in the wishlist is a no-op that returns 200 with the current list.
- **BR4:** Each sessionId has an independent wishlist.
- **BR5:** "Move to cart" adds the item to the cart (quantity 1) and removes it from the wishlist, atomically from the user's perspective.

## Layers Touched

Frontend (Home and Product Detail toggles, Wishlist page, nav and footer links) and backend (new wishlist endpoints following the cart's per-session store pattern).

## Acceptance Criteria

- **AC1:** Given I am on the Home page, when I click the heart icon on a product card, then the product is added to my wishlist, the icon becomes filled, and an "Added to wishlist!" toast appears.
- **AC2:** Given a product's heart icon is filled, when I click it again, then the product is removed and the icon returns to its outline state.
- **AC3:** Given I am on a product's detail page, when I click "Add to wishlist", then the product is added and the label becomes "Remove from wishlist". When I click that, then the product is removed and the label reverts.
- **AC4:** Given I have one or more saved products, when I open the Wishlist page from the nav or footer, then I see each product's image, name and price.
- **AC5:** Given my wishlist is empty, when I open the Wishlist page, then I see "Your wishlist is empty" and no item list.
- **AC6:** Given a product is in my wishlist, when I click "Move to cart", then it is added to my cart (quantity 1), removed from the wishlist, and the nav cart badge updates.
- **AC7:** Given a product is in my wishlist, when I click "Remove" on the Wishlist page, then it disappears immediately without affecting the cart.
- **AC8 (API):** Given a product is already in the wishlist, when it is added again, then the response contains exactly one entry for it.
- **AC9 (API):** Given a productId that does not exist, when it is added, then the response is 400 { error: "Product not found" } and the wishlist is unchanged.
- **AC10 (API):** Given a productId that is not in the wishlist, when it is removed, then the response is 200 and the list is unchanged.
- **AC11 (API):** Given two sessionIds with different products, when each wishlist is fetched, then each returns only its own items.

## Out of Scope

- Persistence across devices or logins.
- Sharing a wishlist through public links.
- Item notes, priority or quantity.
- Sorting or filtering the wishlist.

## Definition of Done

- Code reviewed and merged.
- Unit tests pass for the wishlist utility functions.
- API tests pass for all three endpoints, covering the happy path and BR1 to BR4.
- Manual UI pass across Home, Product Detail, Wishlist, Cart, nav and footer.
