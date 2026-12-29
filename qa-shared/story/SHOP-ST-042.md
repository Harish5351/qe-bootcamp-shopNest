# SHOP-ST-042: Product Q&A

**User Story:** As a shopper, I want to ask a question about a product and see answers, so that I can get information not covered in the description.

**Status:** In Progress

## Reference

- **SpurQuality:** [SNHE-ST-042](https://bootcamp2.spurquality.com/story-details/SNHE-ST-042)
- **PRD ID:** SHOP-ST-042 (FRS/PRD v1.5, section 6.33)
- **PRD epic:** SHOP-EP-007 Customer Engagement & Retention
- **Implementation status:** In progress. Built on branch feature/shop-st-042-product-qa, not yet merged.

## Functional Requirements

- The Product Detail page gains a Q&A section, independent of Reviews.
- Logged-in users can submit questions.
- Any logged-in user can submit answers. Guests cannot.
- Questions and answers are listed most recent first for each product.

## API Endpoints

- GET /api/products/:id/questions
- POST /api/products/:id/questions
- POST /api/products/:id/questions/:questionId/answers

## Layers Touched

Frontend (Q&A section and forms) and backend (question endpoints, nested answer storage).

## Acceptance Criteria

- **AC1:** Given a logged-in user, when they submit a question, then it appears immediately in that product's question list.
- **AC2:** Given a logged-out user, when they try to submit a question, then they are blocked and prompted to log in.
- **AC3:** Given a question, when an answer is submitted, then it appears nested under that question, not as a separate top-level entry.

## Decision

- Who may answer: any logged-in user. Revisit if roles are added in SHOP-ST-038.
