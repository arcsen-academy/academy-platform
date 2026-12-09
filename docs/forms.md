# Forms: Contact seiftamer and Newsletter seiftamer

Form built in SitecoreAI Forms (Design → Forms) and placed on the Contact page (`/contact`, `/ar-EG/contact`) with the `Form` component (`FormId` rendering parameter). Each submission is sent to an external endpoint by a webhook; nothing is stored in the CMS.

## Fields

| Label | Field name (payload key) | Type | Rules |
|---|---|---|---|
| Full name | `fullName` | Short text | Required |
| Email | `email` | Email | Required, pattern `^[^@\s]+@[^@\s]+\.[^@\s]+$` (rejects `test@`) |
| Subject | `subject` | Select: Booking, Baggage, Offers, Other | Required |
| Message | `message` | Long text | Required; help text "At least 20 characters" (see limitation below) |
| I agree that Falcon Air may contact me | `consent` | Checkbox | Required |
| Send | — | Submit button | Shows "Thank you for contacting Falcon Air. We will get back to you soon." |

## Webhook

- Name: `Contact seiftamer webhook`, authentication: none, sent as POST with `Content-Type: application/json`.
- Target: a webhook.site test inbox (public, test data only).
- Selected in the form's settings under **Choose webhook**.

## Tests on localhost:3000/contact

| Case | Result |
|---|---|
| Submit empty | Every required field shows "This field is required" |
| Invalid email `test@` | Rejected: "Email address must follow the format user@example…" |
| Valid test data | Thank-you message shown; request received on webhook.site |

## Payload received on webhook.site (test values only)

```json
{
  "fullName": "Test User",
  "email": "test@example.com",
  "subject": "Booking",
  "consent": true,
  "message": "This is a test message for the assignment form.",
  "domain": "localhost"
}
```

Each field arrives under the **Name** set in the form builder (not the label). `domain` is added by Forms. The request headers also carry the form name (`x-formname: Contact seiftamer`) and the form ID (`x-formid`).

## Arabic (`/ar-EG/contact`)

| Text | Language on /ar-EG/contact |
|---|---|
| Field labels (Full name, Email, Subject, Message, consent text) | English |
| Placeholders (Enter text, Enter email, Select option) | English |
| Help text, counters ("Max 200 characters", "0/1000") | English |
| Validation messages ("This field is required") | English |
| Button (Send) and thank-you message | English |
| Page hero and contact text around the form | Arabic (Sitecore content) |

What is missing: the Forms builder keeps one label/placeholder/message per field. Its per-language section ("English settings") only controls *Hidden* and *Required* per language, and there is no language switcher for labels, so Arabic labels cannot be added to this form. Options would be a second form translated into Arabic (selected on the Arabic page version), or a fix from the product side.

## Limitation found

The Long text field has no minimum-length or pattern rule in this Forms version (only a character limit), so "at least 20 characters" can only be shown as help text, not enforced.

## Challenge: Newsletter seiftamer (Footer)

- Form `Newsletter seiftamer` with two fields only, placed in the **Footer** partial design (`Presentation/Partial Designs/Footer`, `Form` rendering with the form's `FormId`), so it appears on every page in both languages.

| Label | Field name (payload key) | Type | Rules |
|---|---|---|---|
| I agree to receive the Falcon Air newsletter | `consent` | T&C checkbox | Required |
| Email | `email` | Email | Required |
| Submit | — | Submit button | Shows "Form has been submitted successfully." |

- Its own webhook: `Newsletter seiftamer webhook` (no authentication, POST JSON) to the same webhook.site test inbox on the path `/newsletter`, so newsletter and contact requests are easy to tell apart.

### Two submissions compared (test values only)

Submitted from `/offers` and from `/destinations`:

```json
{ "consent": true, "email": "test.offers@example.com", "domain": "localhost" }
{ "consent": true, "email": "test.destinations@example.com", "domain": "localhost" }
```

| Part of the request | From /offers | From /destinations |
|---|---|---|
| Body keys | `consent`, `email`, `domain` | same |
| `domain` | `localhost` | `localhost` |
| `x-formname` / `x-formid` | `Newsletter seiftamer` / the form ID | same |
| `referer` | `http://localhost:3000/` | `http://localhost:3000/` |
| Different | only the email typed, the time and the trace IDs | |

**What tells you which page it came from? Nothing in the request.** The headers identify the *form* (`x-formid`, `x-formname`) and the body gives the site's `domain`, but not the page: the browser only sends the origin as `referer` (no path), and Forms adds no page URL or item ID. To know the page you would add a hidden field filled with the page path, or read it on the front end and send it with the submission.

Note: the footer is dark and the starter's form labels and success message are dark text, so they are hard to read there; the form still works.
