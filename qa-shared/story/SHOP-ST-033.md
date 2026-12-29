# SHOP-ST-033: Downloadable Invoice / Receipt (PDF)

**User Story:** As a customer, I want to download a PDF invoice for my order, so that I have a record for expenses or warranty purposes.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-033](https://bootcamp2.spurquality.com/story-details/SNHE-ST-033)
- **PRD ID:** SHOP-ST-033 (FRS/PRD v1.5, section 6.24)
- **PRD epic:** SHOP-EP-006 Order Management & Fulfillment
- **Implementation status:** Backlog
- **Related story:** SHOP-ST-012 Order History, already implemented on main.

## Functional Requirements

- Order Confirmation and Order History gain a "Download invoice" action.
- The PDF contains the order ID, date, line items, subtotal, discounts, tax, shipping and total. Tax and shipping depend on SHOP-ST-031 and SHOP-ST-030.
- The PDF may be generated in the browser, or by a new GET /api/orders/:orderId/invoice endpoint.

## Business Rules

- Users can download invoices only for orders they are authorized to view.

## Layers Touched

Frontend (download action) and, if server generation is chosen, backend (invoice endpoint with an authorization check).

## Acceptance Criteria

- **AC1:** Given a completed order, when the customer clicks "Download invoice", then a PDF containing every line item is produced.
- **AC2:** Given an invoice, when it is compared with the Order Confirmation, then the totals match to the cent.
- **AC3:** Given a non-existent or unauthorized order ID, when an invoice is requested, then a clear error is shown, not a blank or broken PDF.

## Open Question

- Client-side or server-side PDF generation?
