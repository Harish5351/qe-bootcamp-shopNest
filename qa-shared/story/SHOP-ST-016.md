# SHOP-ST-016: Real Payment Gateway Integration (Sandbox)

**User Story:** As a shopper, I want my payment processed by a real (sandboxed) payment provider, so that checkout behaves like production e-commerce rather than a cosmetic form.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-016](https://bootcamp2.spurquality.com/story-details/SNHE-ST-016)
- **PRD ID:** SHOP-ST-016 (FRS/PRD v1.5, section 6.7)
- **PRD epic:** SHOP-EP-005 Checkout, Payments & Promotions
- **Implementation status:** Backlog

## Functional Requirements

- Replace the client-side card number check with a sandboxed provider's hosted fields or tokenization flow, for example Stripe test mode.
- Checkout sends a payment token, not raw card data, to a new backend endpoint.
- The backend calls the provider's sandbox API to authorize or capture the charge before creating the order.
- Provider test failures, such as a declined card or insufficient funds, appear as clear checkout errors.

## Business Rules

- An order is created only after successful authorization.
- Raw card data must never reach the ShopNest server or its logs.

## Layers Touched

Frontend (provider's hosted fields in Checkout) and backend (payment authorization endpoint, provider sandbox call, gated order creation).

## Acceptance Criteria

- **AC1:** Given a provider test "success" card, when the shopper completes checkout, then the order is created as in today's flow.
- **AC2:** Given a provider test "decline" card, when the shopper completes checkout, then a specific decline error is shown and no order is created.
- **AC3:** Given any payment, when it is processed, then only the provider's payment token reaches the ShopNest server or logs, never the raw card number.

## Open Question

- Which payment provider will be used?
