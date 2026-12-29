# SHOP-ST-014: Product Reviews & Ratings

**User Story:** As a shopper, I want to read and leave reviews on a product, so that I can make a more informed purchase decision and share my own experience.

**Status:** Implemented (Ready To Test)

## Reference

- **SpurQuality:** [SNHE-ST-014](https://bootcamp2.spurquality.com/story-details/SNHE-ST-014)
- **PRD ID:** SHOP-ST-014 (FRS/PRD v1.5, section 6.5)
- **PRD epic:** SHOP-EP-007 Customer Engagement & Retention
- **Implementation status:** Implemented on main. The PRD still lists it as backlog.

## Functional Requirements

- The Product Detail page has a Reviews section (reviews-section) with a 1 to 5 star rating (star-input), optional text (review-text) and submit (review-submit).
- Only logged-in users can submit. Logged-out users see a login prompt (review-login-prompt).
- The average rating and review count appear on product cards and the detail page, calculated on the server.

## API Endpoints

| Method | Endpoint | Success | Errors |
|---|---|---|---|
| GET | /api/products/:id/reviews | 200 { reviews, averageRating, reviewCount } | 404 product not found |
| POST | /api/products/:id/reviews | 201 when created, 200 when updated | 400 invalid review, 401 not logged in, 404 product not found |

## Business Rules

- Each user can have at most one review per product. Submitting again edits the existing review.
- In the current build, ratings must be whole numbers from 1 to 5, text is limited to 1000 characters, and averages are rounded to 1 decimal place.

## Layers Touched

Frontend (star input, review list, rating badge) and backend (review endpoints, review store, average calculation).

## Acceptance Criteria

- **AC1:** Given a logged-in user, when they submit a 5-star review with text, then it appears in the product's review list and the average rating updates.
- **AC2:** Given a logged-out user, when they try to submit a review, then they are blocked and prompted to log in.
- **AC3:** Given a user has already reviewed a product, when they submit again, then the original review is edited and no second entry is added.
- **AC4:** Given a product with no reviews, when it is viewed, then "No reviews yet" is shown.
