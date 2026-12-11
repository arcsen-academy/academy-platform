# Forms: Contact abdelrahmanhany

## The form
- Built in: SitecoreAI → Design → Forms
- Status: Active · available on: falcon-abdelrahmanhany
- Placed on: /contact (Form component, FormId = <form id>)
- Submit action: Show message
- Webhook: "Contact abdelrahmanhany webhook" → https://webhook.site/<my-id> (POST, no authentication: test inbox only)

## Fields
| Label | Type | Name (payload key) | Rules |
|---|---|---|---|
| Full name | Short text | fullName | Required |
| Email | Email | email | Required, valid email |
| Subject | Dropdown (Booking, Baggage, Offers, Other) | subject | Required |
| Message | Long text | message | Required, min 20 characters |
| Consent | Checkbox | consent | Required |

## Tests on localhost:3000/contact
- Empty → errors on all required fields, no request sent
- Email "test@" → rejected, no request sent
- Valid test data → thank-you message, 1 POST on webhook.site

## Payload received (test values only)
Paste the Raw Content from webhook.site here and replace the values:

```json
{
  "...": "paste your real body here"
}
```

- Content-Type header: <...>
- Test webhook request had "test": true; the request from the page had: <...>

## Arabic (/ar/contact)
- In Arabic: <...>
- Still English: <...>
- How I added Arabic labels / what is missing: <...>

## What the builder couldn't do
- <e.g. no minimum-length rule on Long text: the receiving service must check it>
