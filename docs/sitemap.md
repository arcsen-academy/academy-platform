# Sitemap: falcon-seiftamer

Site: `/sitecore/content/seiftamer/falcon-seiftamer` (languages: English `en`, Arabic `ar-EG`).
Item names are lower case with dashes because they become the URL (`/travel-info`, `/travel-info/check-in`, `/about-us`); the friendly names are Display names, set per language.

## Page tree

```
Home
├── Destinations (landing)
│   └── AlUla · Jeddah · Riyadh · Muscat · Petra · Amman · Abha (destination pages)
├── Offers (landing, Offer Cards)
├── Travel info (landing)
│   └── Baggage · Check-in (content pages)
├── About us (content page)
├── Contact (content page + form, Part 6)
└── not-found (content page, 404 page, hidden from the menu: Challenge)
```

Abha is an added destination page (the assignment allows adding pages, not removing sections).
Riyadh has no Arabic version on purpose (Part 2: the destination left to language fallback).

## Page table

| Page | Page template | Page design | Main components | Where its content lives |
|---|---|---|---|---|
| Home | Landing Page | Landing design | Hero, Link List to Destinations / Offers / Travel info | Hero and links: `./Data` |
| Destinations | Landing Page | Landing design | Hero, Navigation (lists its own child pages automatically: Challenge) | Hero: `./Data`; the list is built from the child pages, no content items |
| AlUla | Page (Destination Page) | Destination design | Hero (intro promo), Offer Card, FAQ (Part 5) | Intro promo: `Data/Promos`; FAQ: `./Data`; offer: `Data/Offers` |
| Jeddah | Page (Destination Page) | Destination design | Hero (intro promo), Offer Card | Intro promo: `Data/Promos`; offer: `Data/Offers` |
| Riyadh | Page (Destination Page) | Destination design | Hero | Hero: `./Data` (English only, fallback in Arabic) |
| Muscat | Page (Destination Page) | Destination design | Hero | Hero: `./Data` |
| Petra | Page (Destination Page) | Destination design | Hero | Hero: `./Data` |
| Amman | Page (Destination Page) | Destination design | Hero | Hero: `./Data` |
| Abha | Page (Destination Page) | Destination design | Hero (intro promo) | Intro promo: `Data/Promos` |
| Offers | Landing Page | Landing design | Hero, 3 Offer Cards | Hero: `./Data`; offers: `Data/Offers` |
| Travel info | Landing Page | Landing design | Hero, Link List to Baggage / Check-in | Hero and links: `./Data` |
| Baggage | Content Page | Content design | Hero, Rich Text | Hero and Rich Text: `./Data` |
| Check-in | Content Page | Content design | Hero, Rich Text | Hero and Rich Text: `./Data` |
| About us | Content Page | Content design | Hero, Rich Text | Hero and Rich Text: `./Data` |
| Contact | Content Page | Content design | Hero, Rich Text, Form (Part 6) | Hero and Rich Text: `./Data`; form: Forms |
| not-found | Content Page | Content design | Hero, Rich Text | Hero and Rich Text: `./Data` |

Every page also gets the shared **Header** (logo, title, Navigation) and **Footer** (address, contact details and copyright, footer link list, Newsletter form) from its page design; their content lives in `Presentation/Partial Designs/Header/Data` and `.../Footer/Data`.

In this project the template named `Page` plays the role of "Destination Page": it was created in Session 4 with `_Seo` and the page base templates, and the "Destination Page Branch" creates new destination pages from it.

## Insert options: the Destinations vs Travel info problem

Destinations and Travel info are both Landing Pages but must allow different children.

**Solution chosen: insert options set on the item itself**, not on the template's `__Standard Values`.

| Parent | May contain | Where it is set |
|---|---|---|
| Home | Landing Page, Content Page | on the Home item |
| Destinations | Destination Page (via Destination Page Branch) | on the Destinations item |
| Travel info | Content Page | on the Travel info item |
| Destination pages, Content pages (and Offers) | nothing | empty Insert Options on the `Page`, `Content Page` and `Landing Page` standard values |

Why: one Landing Page template keeps a single base, one workflow and one page design; the value on the item overrides the value from the template's standard values. The cost: a new landing page gets no insert options until someone sets them on that item.

## Page designs and template mapping

- Partial designs: `/sitecore/content/seiftamer/falcon-seiftamer/Presentation/Partial Designs` (Header, Footer).
- Page designs: `/sitecore/content/seiftamer/falcon-seiftamer/Presentation/Page Designs` (Destination design, Landing design, Content design).
- Template to design mapping: Content Editor → `/sitecore/content/seiftamer/falcon-seiftamer/Presentation/Page Designs`, field **Template to design mapping** (raw field name `TemplatesMapping`) (Page → Destination design, Landing Page → Landing design, Content Page → Content design).

## Research notes

- **Display name vs item name**: the item name is the URL segment and is shared by all languages (`travel-info`); the Display name (`__Display name`) is versioned, so each language can show its own friendly name ("Travel info" / "معلومات السفر") in the content tree without changing the URL.
- **What the Navigation component reads**: the starter `Navigation.tsx` reads `NavigationTitle` ("Link caption in navigation") first, then `Title`, and only then the item's `DisplayName`. So both `__Display name` and `NavigationTitle` are filled in English and Arabic. Pages can be hidden from the menu with the `NavigationFilter` field.

## Challenges

### 404 page
- Page `Home/not-found` (Content Page, Hero + Rich Text) in English and Arabic, approved and published.
- Research: for a headless site the not-found page is chosen in the site's **Settings** item (template *JSS Settings*), field **Error404Page** (`/sitecore/content/seiftamer/falcon-seiftamer/Settings`). The starter's `not-found.tsx` asks Edge for it with `client.getErrorPage(ErrorPage.NotFound, { site, locale })`.
- The page's `NavigationFilter` is set to *Hide from main navigation*, and the header's Navigation rendering has the same item in its `Filter` parameter, so the 404 page doesn't appear in the menu.
- Code fix in `src/app/[site]/[locale]/[[...path]]/not-found.tsx`: the page params cache is empty when Next renders the not-found boundary, so every 404 came back in English. It now falls back to the `x-sc-locale` / `x-sc-rewrite` request headers that the Sitecore proxy sets, and wraps the page in the same `lang`/`dir` element as `page.tsx`, so `/ar-EG/<missing>` renders the Arabic 404 right-to-left. Both return HTTP 404.

### Destinations lists its pages automatically
- The hand-made Link List on Destinations was replaced with the starter's **Navigation** rendering: `NavigationRoot` = the Destinations page, `LevelFrom` = `LevelTo` = level 1, `Filter` = *Hide from main navigation*.
- It lists the child pages only (the `Data` folder isn't a page, so it is skipped). A new destination page created under Destinations appears in the list after it is published, with no extra content item to edit.
- English shows all 7 destinations; Arabic shows 6, because Riyadh has no Arabic version (the Part 2 fallback case).
- The old `Destinations/Data/Links` items are no longer used by the page.
