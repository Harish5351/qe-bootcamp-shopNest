# SHOP-ST-007: Shopping Cart Management

**User Story:** As a shopper, I want to add, view, and remove items from my cart, so that I can control what I'm about to buy.

**Status:** Implemented (Ready To Test)

## Reference

- **SpurQuality:** [SNHE-ST-007](https://bootcamp2.spurquality.com/story-details/SNHE-ST-007)
- **PRD ID:** SHOP-ST-007 (FRS/PRD v1.5, section 4.6)
- **PRD epic:** SHOP-EP-004 Cart & Wishlist
- **Implementation status:** Implemented

## Functional Requirements

- **Add:** available from Home product cards and the Product Detail page. Adding a product already in the cart increases its quantity.
- **View:** /cart (cart-page) lists each line (cart-item-{productId}) with thumbnail, name, price x quantity = line total, and a Remove button (cart-remove-{productId}). An empty cart shows "Cart is empty" (cart-empty).
- **Remove:** removes the whole line, not one unit.
- **Total:** cart-total shows the sum of line totals, calculated on the server.
- **Nav badge:** cart-count shows total item quantity, not line count, with a brief bump animation on change. Out-of-order responses are discarded.
- **Checkout:** cart-checkout opens /checkout and is disabled when the cart is empty.

## API Endpoints

| Method | Endpoint | Body | Result |
|---|---|---|---|
| GET | /api/cart/:sessionId | None | 200 { items, total }. An unknown session returns an empty cart. |
| POST | /api/cart/:sessionId/add | { productId, quantity } | 200 { items, total }, or 400 for an invalid quantity or unknown product |
| POST | /api/cart/:sessionId/remove | { productId } | 200 { items, total } |

## Business Rules and Limitations

- The cart belongs to an anonymous sessionId in localStorage, shared by guest and logged-in use of the same browser.
- Carts are held in memory and lost on server restart.
- POST /api/cart/:sessionId/update exists but has no UI control. See SHOP-ST-011.

## Layers Touched

Frontend (Cart page, nav badge, add and remove actions, cart-changed event) and backend (cart endpoints and total calculation).

## Acceptance Criteria

- **AC1:** Given a product is in the cart, when the same product is added again, then there is one line with quantity 2.
- **AC2:** Given a line with any quantity, when the shopper removes it, then the whole line is removed.
- **AC3:** Given any cart, when an item is added or removed, then the nav badge immediately shows the total quantity across all lines.
- **AC4:** Given an empty cart, when the shopper views /cart, then the Checkout button is disabled.
