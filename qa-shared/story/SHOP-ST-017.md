# SHOP-ST-017: Admin / Catalog Management

**User Story:** As an admin, I want to create, edit, and deactivate products, so that the catalog isn't limited to the hard-coded seed list.

**Status:** Backlog

## Reference

- **SpurQuality:** [SNHE-ST-017](https://bootcamp2.spurquality.com/story-details/SNHE-ST-017)
- **PRD ID:** SHOP-ST-017 (FRS/PRD v1.5, section 6.8)
- **PRD epic:** SHOP-EP-002 Product Catalog & Discovery
- **Implementation status:** Backlog
- **Dependency:** SHOP-ST-038 RBAC, for the admin role. Until it exists, an interim single-admin check may be used if clearly flagged as temporary.

## Functional Requirements

- An **/admin/products** area lists all products with Create, Edit and Deactivate actions.
- Editing covers name, price, category, description and image.
- Deactivating hides a product from the public catalog without deleting its historical order references.
- Product data moves from the hard-coded array to a mutable server-side store, still in memory.

## Proposed API Endpoints

- POST /api/products to create.
- PUT /api/products to edit (exact path to be confirmed in design).
- POST /api/products/:id/deactivate to deactivate.

## Business Rules

- The admin role is checked on the server for every admin endpoint.

## Layers Touched

Frontend (admin product list and forms) and backend (admin endpoints, role check, mutable product store).

## Acceptance Criteria

- **AC1:** Given an admin, when they create a product, then it is immediately visible in the public catalog.
- **AC2:** Given an admin, when they change a product's price, then its card and detail page immediately show the new price.
- **AC3:** Given a product referenced by an order, when an admin deactivates it, then it leaves the public catalog but remains in that order.
- **AC4:** Given a non-admin, when they call an admin endpoint directly, then the response is 403.
