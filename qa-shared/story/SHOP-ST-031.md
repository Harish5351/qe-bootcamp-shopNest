# SHOP-ST-031: Tax Calculation by Region

**User Story:** As a shopper, I want to see tax calculated based on my shipping country, so that the total I pay reflects applicable tax.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-031](https://bootcamp2.spurquality.com/story-details/SNHE-ST-031)
- **PRD ID:** SHOP-ST-031 (FRS/PRD v1.5, section 6.22)
- **PRD epic:** SHOP-EP-005 Checkout, Payments & Promotions
- **Implementation status:** Backlog

## Functional Requirements

- A region-to-tax-rate table is applied using the Country entered at checkout. Checkout does not send the country to the server today, so the request must be extended.
- Order confirmation shows tax as its own line, separate from subtotal, discount and shipping.

## Business Rules

- Tax is calculated on the post-discount subtotal.
- Countries not in the table use a configurable default rate, for example 0%, and do not block checkout.

## Layers Touched

Frontend (tax line, sending the country) and backend (tax table, checkout calculation).

## Acceptance Criteria

- **AC1:** Given a country with a defined tax rate, when the shopper checks out, then the correct tax is added to the final total.
- **AC2:** Given an unrecognized country, when the shopper checks out, then the default rate applies and the order is placed.
- **AC3:** Given a discounted order, when tax is calculated, then it uses the post-discount subtotal, never the pre-discount price.

## Open Question

- Which countries and rates are needed? Country is a free-text field today, so matching rules must also be defined.
