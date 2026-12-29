# SHOP-ST-032: Order Cancellation, Returns & Refunds

**User Story:** As a customer, I want to cancel a recent order or request a return, so that I can get a refund when something isn't right.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-032](https://bootcamp2.spurquality.com/story-details/SNHE-ST-032)
- **PRD ID:** SHOP-ST-032 (FRS/PRD v1.5, section 6.23)
- **PRD epic:** SHOP-EP-006 Order Management & Fulfillment
- **Implementation status:** Backlog
- **Dependency:** SHOP-ST-012 Order History, which is already implemented on main. Related to SHOP-ST-022 Inventory for restoring stock.

## Functional Requirements

- The order detail view offers "Cancel order" within a defined window, for example before shipping or within N hours of placement.
- Outside that window it offers "Request return" instead, up to a defined number of days after delivery.
- The order moves to Cancelled or Return Requested, and a mocked refund of the order total is triggered.

## Proposed API Endpoints

- POST /api/orders/:orderId/cancel
- POST /api/orders/:orderId/return

## Business Rules

- If Inventory (SHOP-ST-022) is implemented, stock is restored for cancelled or returned items. Otherwise stock is unaffected.

## Layers Touched

Frontend (actions on the order detail view) and backend (new endpoints, status transitions, mocked refund).

## Acceptance Criteria

- **AC1:** Given an order within the cancellation window, when the customer cancels it, then its status becomes "Cancelled" and a refund confirmation is shown.
- **AC2:** Given an order outside the window, when the customer views it, then "Request return" is shown instead of "Cancel order".
- **AC3:** Given SHOP-ST-022 is implemented, when an order is cancelled or returned, then its items are restored to stock. Without SHOP-ST-022, stock is unaffected.

## Open Question

- What are the cancellation and return windows? The app has no shipped or delivered status today.
