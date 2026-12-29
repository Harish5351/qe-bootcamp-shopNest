# SHOP-ST-010: About Us Page

**User Story:** As a visitor, I want to learn what ShopNest and SpurQLabs are, so that I understand the context of the site.

**Status:** Implemented (Ready To Test)

## Reference

- **SpurQuality:** [SNHE-ST-010](https://bootcamp2.spurquality.com/story-details/SNHE-ST-010)
- **PRD ID:** SHOP-ST-010 (FRS/PRD v1.5, section 4.10)
- **PRD epic:** SHOP-EP-008 Content & Support Pages
- **Implementation status:** Implemented

## Functional Requirements

- Static route **/about** (about-page) describes ShopNest's purpose as a QA reference app and SpurQLabs as its maintainer.
- The page has three info cards: "Why ShopNest exists", "Built for testing practice" and "About SpurQLabs".
- The page is reachable from the nav bar and footer.

## Layers Touched

Frontend only. The content is static and needs no server data.

## Acceptance Criteria

- **AC1:** Given a visitor opens /about, when the page loads, then all three info cards are shown and there are no console errors.

## Out of Scope

- Dynamic data and forms.
