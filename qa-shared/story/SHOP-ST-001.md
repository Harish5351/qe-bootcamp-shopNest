# SHOP-ST-001: Contact Us Module - Form Submission

**User Story:** As a visitor, I want to send a message via the Contact Us page, so that I can reach ShopNest with a question.

**Status:** Implemented (Ready To Test)

## Reference

- **SpurQuality:** [SNHE-ST-001](https://bootcamp2.spurquality.com/story-details/SNHE-ST-001)
- **PRD ID:** SHOP-ST-001 (FRS/PRD v1.5, section 4.7)
- **PRD epic:** SHOP-EP-008 Content & Support Pages
- **Implementation status:** Implemented

## Functional Requirements

- Route **/contact** (contact-page) shows a form with Email (contact-email), Name (contact-name), Message (contact-message, textarea) and a submit button (contact-submit).
- Submission checks only that all three fields are non-empty, then replaces the form with a confirmation (contact-sent): "Thanks {name}, we received your message and will reply to {email} soon."

## Business Rules and Limitations

- The feature is entirely client-side. No message is sent or stored.
- Email format is not validated by the application beyond being non-empty.
- Submitting with an empty field shows no inline error (PRD Known Limitation 7).

## Layers Touched

Frontend only. There is no backend endpoint.

## Acceptance Criteria

- **AC1:** Given all fields are filled, when the visitor submits the form, then the thank-you message is shown, personalized with the entered name and email.
- **AC2:** Given any field is empty, when the visitor submits the form, then the form stays in place and no error message is shown.

## Out of Scope

- Persisting messages, or sending an email or notification.
