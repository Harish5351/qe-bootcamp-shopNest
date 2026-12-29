# SHOP-ST-020: Account/Cart Linking on Login

**User Story:** As a shopper who added items to my cart before logging in, I want those items still in my cart after I log in, so that I don't lose my selections.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-020](https://bootcamp2.spurquality.com/story-details/SNHE-ST-020)
- **PRD ID:** SHOP-ST-020 (FRS/PRD v1.5, section 6.11)
- **PRD epic:** SHOP-EP-004 Cart & Wishlist
- **Implementation status:** Backlog

## Background

Today the cart belongs only to the browser's sessionId, which does not change on login or logout, so guest items already remain visible. The merge matters once carts are also tied to accounts, for example when a user logs in on a second device. The PRD recommends scheduling this story with the first one that makes cart identity diverge.

## Functional Requirements

- Carts can be associated with a user account.
- Login reconciles the guest session cart with any cart already tied to the account.

## Business Rules

- Line items from both carts are merged.
- Quantities are summed for products in both carts.
- Neither cart is silently discarded.

## Layers Touched

Frontend (triggering the merge at login) and backend (merge logic).

## Acceptance Criteria

- **AC1:** Given a guest with items in their cart, when they log in, then the same items are still in the cart.
- **AC2:** Given an account with a saved cart, when the user logs in on a second device or browser that has its own cart, then both are merged and shared products' quantities are summed.
- **AC3:** Given any merge at login, when it completes, then no cart items are lost.
