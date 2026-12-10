# Contact form (Part 6)

Form **Contact halakhalil** in SitecoreAI Forms (Design → Forms), status **Active**, form ID `3cb9698a0e4047f6940a78c72169687f-euw`.
It is placed on `/contact` (headless-main, after the text) with the **Form** component (`/sitecore/layout/Renderings/Feature/JSS Experience Accelerator/Forms/Form`, parameter `FormId=3cb9698a0e4047f6940a78c72169687f-euw`), and the page is published in English and Arabic. Submissions are **not stored in the CMS**: each one is POSTed to a webhook.

## Fields

| Field | Type | Name (key in the webhook body) | Rules |
|-------|------|--------------------------------|-------|
| Full name | Short text | `fullName` | Required, max 200 characters |
| Email | Email | `email` | Required, must be a valid email address |
| Subject | Select (Booking, Baggage, Offers, Other) | `subject` | Required |
| Message | Long text | `message` | Required, max 1000 characters; help text "At least 20 characters." |
| Consent | Checkbox "I agree that Falcon Air may contact me" | `consent` | Required |
| Send | Button | – | After sending: success message "Thank you! We'll get back to you soon." |

**Minimum length of Message:** the SitecoreAI Forms Long text field only has a *Character limit* (maximum) and a *Pattern* setting, not a minimum length, so the 20-character rule is shown as help text rather than enforced.

## Webhook

- Name: **Contact halakhalil webhook**, authentication: none, method POST, body JSON.
- URL: my own webhook.site inbox (not repeated here). Only test data was sent.
- Selected in the form's **Settings → Choose webhook**.

## Validation tests

| Test | Result |
|------|--------|
| Send empty | Every required field shows "This field is required" |
| Email `test@` | Rejected: "Email address must follow the format user@example.com" |
| Valid test data | Request arrives on webhook.site (see below) |

The three tests were run with the form's **Test webhook** tool in SitecoreAI Forms.

**Why not on localhost:** the Content SDK `Form` component loads the form in the browser from Experience Edge with the **Context ID** (`NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID`). My old academy-dev Context ID doesn't work with the SitecoreAI: demo environment, and I don't have access to the demo environment's Context ID, so my local app reads content directly from the CM, and `/contact` renders the text but not the form. With the demo Context ID in `.env.local`, the same page shows the form.

## Request received on webhook.site (test data only)

Headers (relevant ones):

```
Content-Type: application/json
X-FormName: Contact halakhalil
X-FormId: 3cb9698a0e4047f6940a78c72169687f-euw
```

Body:

```json
{
  "fullName": "Test Traveller",
  "email": "test.traveller@example.com",
  "subject": "Baggage",
  "consent": true,
  "message": "This is a test message about baggage allowance.",
  "domain": "app.sitecorecloud.io"
}
```

Each field's **Name** becomes its JSON key, a checkbox is sent as a boolean, and the select sends the option text. `domain` tells you where the form was submitted from (here the Forms test tool; from the site it is the site's host), and `X-FormName` / `X-FormId` identify the form.

## Arabic (`/ar-EG/contact`)

The rest of the Contact page (hero, text, menu, footer) is in Arabic, but **the form itself stays in English**: Full name, Email, Subject and its options, Message, the consent text, the Send button and the validation/success messages.

The Forms builder only shows **English settings** for each field (Hidden for English, Required for English); I found no Arabic language version of the form and no way to add Arabic labels. What would be needed: an Arabic version of the form (or a second form "Contact halakhalil AR" placed only on the Arabic version of the page) with translated labels, options, button text and messages.
