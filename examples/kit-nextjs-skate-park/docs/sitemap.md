
# Falcon Website Sitemap

## Site Structure

Home
├── Destinations (Landing Page)
│   ├── AlUla (Destination Page)
│   ├── Jeddah (Destination Page)
│   ├── Riyadh (Destination Page)
│   ├── Muscat (Destination Page)
│   ├── Petra (Destination Page)
│   └── Amman (Destination Page)
├── Offers (Landing Page)
├── Travel Info (Landing Page)
│   ├── Baggage (Content Page)
│   └── Check-in (Content Page)
├── About Us (Content Page)
└── Contact (Content Page + Form)

## Page Planning

| Page | Page Template | Page Design | Main Components | Content Location |
|---|---|---|---|---|
| AlUla | Destination Page | Destination design | Hero, Intro, Offer Cards, FAQ | ./Data and Data/Offers |
| Jeddah | Destination Page | Destination design | Hero, Intro, Offer Cards, FAQ | ./Data and Data/Offers |
| Riyadh | Destination Page | Destination design | Hero, Intro, Offer Cards, FAQ | ./Data and Data/Offers |
| Muscat | Destination Page | Destination design | Hero, Intro, Offer Cards, FAQ | ./Data and Data/Offers |
| Petra | Destination Page | Destination design | Hero, Intro, Offer Cards, FAQ | ./Data and Data/Offers |
| Amman | Destination Page | Destination design | Hero, Intro, Offer Cards, FAQ | ./Data and Data/Offers |
| Destinations | Landing Page | Landing design | Hero, destination links | ./Data |
| Offers | Landing Page | Landing design | Hero, Offer Cards | ./Data and Data/Offers |
| Travel Info | Landing Page | Landing design | Hero, links to child pages | ./Data |
| Baggage | Content Page | Content design | Hero, Rich Text | ./Data |
| Check-in | Content Page | Content design | Hero, Rich Text | ./Data |
| About Us | Content Page | Content design | Hero, Rich Text | ./Data |
| Contact | Content Page | Content design | Hero, Rich Text, Form | ./Data |

## Insert Options Decision

Use separate landing page templates for Destinations and Travel Info:

- Destinations Landing: allows Destination Page children.
- Section Landing: allows Content Page children.

This ensures authors can only create the correct page types.

## Page Design Mapping

- Destination Page → Destination design
- Destinations Landing → Landing design
- Section Landing → Landing design
- Content Page → Content design
