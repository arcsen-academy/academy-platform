# Contact form, mohamedhosny

## Form
- Name in Forms: **Contact mohamed**
- Page: `/contact` (Content Page under Home)
- Webhook: **Contact mohamed webhook**, method POST, to a webhook.site test inbox (URL not recorded here)

## Fields

| Field | Type | Rules |
|---|---|---|
| Full name | Short text | Required |
| Email | Email | Required, valid email |
| Subject | Select: Booking, Baggage, Offers, Other | Required |
| Message | Long text | Required, at least 20 characters |
| Consent | Checkbox: "I agree that Falcon Air may contact me" | Required |
| Send | Button | Shows a thank-you message after sending |

## Tests on localhost:3000/contact
- Empty submit: every required field showed an error.
- Invalid email (`test@`): rejected.
- Valid test data: the thank-you message appeared and the request reached webhook.site.

## Webhook payload (test values only)

The webhook sends a POST with `content-type: application/json`. The request headers include `x-formname` (the form's name) and `x-formid`. The body is a flat JSON object. Each field key is the field type plus a short generated ID, and the last key says which site sent it:

```json
{
  "text_e44d2": "Test User",
  "email_fbab5": "test@example.com",
  "singleselect_5ddd3": "Booking",
  "checkbox_53098": true,
  "long_text_e7671": "This is a test message with more than twenty characters.",
  "domain": "localhost"
}
```

| Key | Field |
|---|---|
| `text_e44d2` | Full name |
| `email_fbab5` | Email |
| `singleselect_5ddd3` | Subject |
| `checkbox_53098` | Consent |
| `long_text_e7671` | Message |
| `domain` | Site that sent the form (here: localhost) |

Note: the keys are generated IDs, not the labels, so a receiving service must map them to the fields. In my test the Subject value arrived as `Option 1`, which means the Select options still have placeholder values. I will rename them to Booking, Baggage, Offers, Other.

## Arabic (`/ar/contact`)

Arabic labels:
- (none / list what you saw)

Labels still in English:
- (field labels, Subject options, button text, error messages: delete what is not true)

What is missing: the Forms builder has no per-language labels in my version, so the form shows English labels on `/ar/contact`. (Change this if you found an Arabic option.)