# SHOP-ST-040: Loyalty Points / Rewards Program

**User Story:** As a shopper, I want to earn points on purchases and redeem them for discounts, so that I'm rewarded for repeat business.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-040](https://bootcamp2.spurquality.com/story-details/SNHE-ST-040)
- **PRD ID:** SHOP-ST-040 (FRS/PRD v1.5, section 6.31)
- **PRD epic:** SHOP-EP-007 Customer Engagement & Retention
- **Implementation status:** Backlog

## Functional Requirements

- Completed orders by logged-in users earn points at a defined rate, for example 1 point per $1 of the final paid total.
- A new account page shows the points balance and a history of earned and redeemed points.
- Logged-in users can redeem points at checkout at a defined rate, for example 100 points = $1.

## Business Rules

- The points balance can never be negative.
- Guests neither earn nor redeem points.

## Layers Touched

Frontend (points page, redemption at checkout) and backend (points ledger, earning and redemption logic).

## Acceptance Criteria

- **AC1:** Given a logged-in user and the default rate, when they complete a $100 order, then the expected number of points is added to their balance.
- **AC2:** Given available points, when they are redeemed at checkout, then the total falls, the points are deducted, and the balance does not go negative.
- **AC3:** Given a guest, when they check out, then no points are earned or redeemed and a message such as "Log in to earn points" is shown.

## Open Question

- Can points be combined with coupons and gift cards, and in what order?
