# Falcon Air - Forms Documentation

## 1. Contact Form

- **Page:** Contact (`/contact`)
- **Component:** Contact Form
- **Languages Supported:** English (`en`) and Arabic (`ar-EG`, RTL)

## 2. Fields & Validation

- **Full Name:** Required text field
- **Email Address:** Required email field (valid email format)
- **Phone Number:** Optional or required text/tel field
- **Subject / Inquiry Type:** Selection or text field
- **Message:** Required multi-line text area

## 3. Submission Behavior

- Validates required fields and email format before submission.
- Displays clear feedback message (success confirmation or validation error) in the active language (`en` / `ar-EG`).
- Stores or routes submissions according to the configured Sitecore / form handling setup.