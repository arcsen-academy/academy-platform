# falcon-abdelrahmanhany — Sitemap

## Tree

```
Home
├── Destinations (landing)
│   ├── AlUla · Jeddah · Riyadh · Muscat · Petra · Amman (destination pages, required)
│   └── Cairo · Dubai · Luxor · Marrakesh · Medina (destination pages, added)
├── Offers (landing, Offer Cards)
├── Travel info (landing)
│   └── Baggage · Check-in (content pages)
├── About us (content page)
└── Contact (content page + form, Part 6)
```

## Pages

| Page | URL | Page template | Page design | Main components | Where its content lives | Status now |
| --- | --- | --- | --- | --- | --- | --- |
| Home | / | Page (site template) | Landing design | Hero, Offer Cards, links to sections | Hero and texts: ./Data; offers: Data/Offers | Exists (keeps Page; insert options on the item) |
| Destinations | /destinations | Destinations Landing | Landing design | Hero, links to destination pages | Hero: ./Data | Exists (template Page → change to Destinations Landing) |
| AlUla | /destinations/alula | Destination Page | Destination design | Hero, intro text, Offer Cards, FAQ | Hero, intro and FAQ: ./Data; destination: Data/Destinations/AlUla; offers: Data/Offers (Winter in AlUla) | Exists (template Page → change to Destination Page) |
| Jeddah | /destinations/jeddah | Destination Page | Destination design | Hero, intro text, Offer Cards | Hero: ./Data; destination: Data/Destinations/Jeddah; offers: Data/Offers (Jeddah Weekend) | Exists (template Page → change to Destination Page) |
| Riyadh | /destinations/riyadh | Destination Page | Destination design | Hero, intro text, Offer Cards | Hero: ./Data; destination: Data/Destinations/Riyadh; offers: Data/Offers (Riyadh Season Break) | Exists (template Page → change to Destination Page) |
| Muscat | /destinations/muscat | Destination Page | Destination design | Hero, intro text | Hero: ./Data; destination: Data/Destinations/Muscat | Create page (data item exists) |
| Amman | /destinations/amman | Destination Page | Destination design | Hero, intro text | Hero: ./Data; destination: Data/Destinations/Amman | Create page (data item exists) |
| Cairo | /destinations/cairo | Destination Page | Destination design | Hero, intro text, Offer Cards | Hero: ./Data; destination: Data/Destinations/Cairo; offers: Data/Offers (Cairo Culture Week) | Exists (template Page → change to Destination Page) |
| Dubai | /destinations/dubai | Destination Page | Destination design | Hero, intro text | Hero: ./Data; destination: Data/Destinations/Dubai | Create page (data item exists) |
| Luxor | /destinations/luxor | Destination Page | Destination design | Hero, intro text | Hero: ./Data; destination: Data/Destinations/Luxor | Create page (data item exists) |
| Marrakesh | /destinations/marrakesh | Destination Page | Destination design | Hero, intro text | Hero: ./Data; destination: Data/Destinations/Marrakesh | Exists (template Page → change to Destination Page) |
| Medina | /destinations/medina | Destination Page | Destination design | Hero, intro text | Hero: ./Data; destination: Data/Destinations/Medina | Create page (data item exists) |
| Offers | /offers | Landing Page | Landing design | Hero, Offer Cards (all 4 offers) | Hero: ./Data; offers: Data/Offers | Create |
| Travel info | /travel-info | Landing Page | Landing design | Hero, links to Baggage and Check-in | Hero: ./Data | Create |
| Baggage | /travel-info/baggage | Content Page | Content design | Hero, Rich Text | Hero and text: ./Data | Create |
| Check-in | /travel-info/check-in | Content Page | Content design | Hero, Rich Text | Hero and text: ./Data | Create |
| About us | /about-us | Content Page | Content design | Hero, Rich Text | Hero and text: ./Data | Exists as "About" (template Page → Content Page; rename to about-us) |
| Contact | /contact | Content Page | Content design | Hero, Rich Text, Form (Part 6) | Hero: ./Data; form: Forms (Contact abdelrahmanhany) | Create |

## Decision: two kinds of landing page

Destinations and Travel info are both landing pages but must allow different children.
I chose **two landing templates**. All page templates use the site's Page template as their base:

- **Landing Page** (Offers, Travel info): insert options = Content Page
- **Destinations Landing** (Destinations): inherits Landing Page, insert options = Destination Page Branch (so each new destination gets its ./Data folder and Hero)
- **Destination Page** and **Content Page**: no insert options
- **Home** keeps the Page template, so its insert options (Landing Page, Destinations Landing, Content Page) are set on the Home item itself

Both landing templates are mapped to the Landing design.

Why: Home and all my existing pages use the same Page template, so insert options on its standard values would apply to every page. I gave each page type its own template (Destination Page, Landing Page, Destinations Landing, Content Page) with the Page template as base, and put the insert options on each template's standard values, so the rule is the same for every new item of that type and is serialized with my templates. Home is the only exception: it keeps the Page template, so its insert options are set on the Home item itself.

## Page design mapping

Path I used: /sitecore/content/abdelrahmanhany/falcon-abdelrahmanhany/Presentation/Page Designs, field "Template to design mapping" (TemplatesMapping, section Designing).

| Page template | Page design |
| --- | --- |
| Page (Home only) | Landing design |
| Destination Page | Destination design |
| Destinations Landing | Landing design |
| Landing Page | Landing design |
| Content Page | Content design |

Header and Footer already existed from the Basic site template, so I edited them instead of creating duplicates.

## ./Data vs Data/

- Content used by one page only (Hero, FAQ) → that page's own `./Data` folder, so it moves and is deleted with the page.
- Content reused by several pages (destinations, offers, airports) → the shared `Data/...` folders under the site, edited once and updated everywhere.
