# falcon-halakhalil: sitemap

Site: `/sitecore/content/halakhalil/falcon-halakhalil` · languages English (`en`) and Arabic (`ar-EG`) · environment SitecoreAI: demo.

```
Home
├── Destinations (landing)
│   └── AlUla · Jeddah · Riyadh · Muscat · Petra · Amman (destination pages)
├── Offers (landing, Offer Cards)
├── Travel info (landing)
│   └── Baggage · Check-in (content pages)
├── About us (content page)
└── Contact (content page + form, Part 6)
```

| Page | Item path under Home | Page template | Page design | Main components | Where its content lives |
|------|----------------------|---------------|-------------|-----------------|-------------------------|
| Home | `/` | Page | Default | Hero, Rich Text, 3 Offer Cards | Hero, text: `Home/Data`; offers: `Data/Offers` |
| Destinations | `/destinations` | Landing Page | Landing design | Hero, Rich Text (links to the 6 destination pages) | `destinations/Data` |
| AlUla | `/destinations/alula` | Page (created before Destination Page existed) | Default | Hero, Offer Card, FAQ, AlUla intro (Promo) | Hero, FAQ, intro: `./Data`; offer: `Data/Offers` |
| Jeddah | `/destinations/jeddah` | Page (created before Destination Page existed) | Default | Offer Card | `Data/Offers` |
| Riyadh | `/destinations/riyadh` | Destination Page (from Destination Page Branch) | Destination design | Hero, Rich Text | `./Data` |
| Muscat | `/destinations/muscat` | Destination Page (from Destination Page Branch) | Destination design | Hero, Rich Text | `./Data` |
| Petra | `/destinations/petra` | Destination Page (from Destination Page Branch) | Destination design | Hero, Rich Text | `./Data` |
| Amman | `/destinations/amman` | Page (workflow test, Part 1.3) | Default | Hero | `./Data` |
| Offers | `/offers` | Landing Page | Landing design | Hero, Rich Text, 3 Offer Cards (discount badge on) | Hero, text: `./Data`; offers: `Data/Offers` |
| Travel info | `/travel-info` | Landing Page | Landing design | Hero, Rich Text (links to Baggage and Check-in) | `./Data` |
| Baggage | `/travel-info/baggage` | Content Page | Content design | Hero, Rich Text | `./Data` |
| Check-in | `/travel-info/check-in` | Content Page | Content design | Hero, Rich Text | `./Data` |
| About us | `/about-us` | Content Page | Content design | Hero, Rich Text | `./Data` |
| Contact | `/contact` | Content Page | Content design | Hero, Rich Text, Form (Part 6) | `./Data`; form: Forms |

Shared header and footer on every page come from the **Header** and **Footer** partial designs (`Presentation/Partial Designs`), which every page design includes:
- **Header:** Image (Falcon Air logo, `Data/Images/Falcon logo`) and the starter's Navigation (rooted at Home).
- **Footer:** Rich Text with address and copyright, a Link List (`Data/Link Lists/Footer links`) and Rich Text with contact details.

## Page templates

All three inherit `/sitecore/templates/Project/halakhalil/Page` (which already inherits `_Seo` and the starter's page bases with **Title**) and a small base `_Summary` with **Summary**. Each has `__Standard Values` with **Default workflow** = Falcon workflow halakhalil.

| Parent | May contain | Where it is set |
|--------|-------------|-----------------|
| Home | Landing Page, Content Page | on the Home **item** (Home uses the generic Page template, so its standard values can't be used without affecting every Page item) |
| Destinations (Landing Page) | Destination Page Branch | on the Destinations **item** (override) |
| Travel info, Offers (Landing Page) | Content Page | Landing Page `__Standard Values` |
| Destination Page, Content Page | nothing | their `__Standard Values` have no insert options |

**The two-landing-pages problem.** Destinations and Travel info are both Landing Pages but need different children. I chose **insert options set on the item** for Destinations: Landing Page's standard values allow Content Page (the general rule for section landings like Travel info and Offers), and only the Destinations item overrides it with Destination Page Branch. The alternative, two landing templates (Destinations Landing and Section Landing), keeps every rule on standard values, but adds a template that differs from Landing Page only in its insert options. There is exactly one Destinations section, so a single, documented override is simpler.

**Destination pages and templates.** Riyadh, Muscat and Petra are Destination Pages created from the Destination Page Branch (page + `Data/<name> hero`). AlUla, Jeddah and Amman were created earlier from the generic Page template; SitecoreAI can't change an item's template through the API, so they keep it (Content Editor → Configure → Change would switch them, which would also move them to the Destination design).

## Page designs and the template mapping

| Template | Page design |
|----------|-------------|
| Page | Default |
| Destination Page | Destination design |
| Landing Page | Landing design |
| Content Page | Content design |

**Research, where the mapping lives:** on the item `/sitecore/content/halakhalil/falcon-halakhalil/Presentation/Page Designs`, field **TemplatesMapping**: a URL-encoded list of `{template ID}={page design ID}` pairs. In the Page builder it is the "Templates" mapping under Design → Page designs; through the Authoring API it is the `configurePageDesigns` mutation.

## Item names, display names and the menu

- Item names are lower case with dashes (`travel-info`, `check-in`, `about-us`) because they become the URLs.
- Every page has a **Display name** in English and Arabic (for example Travel info / معلومات السفر).

**Research, display name vs navigation:** the item **name** is the URL segment and must be unique among siblings; the **display name** (`__Display name`, per language) is only what editors see in the content tree and Page builder. The starter's **Navigation** component does **not** read the display name: its JSON returns `NavigationTitle` per item, from the page's **Navigation Title** field (standard values pre-fill it with `$name`, which is why a new page first showed up as "destinations-new"). So every page has its Navigation Title set in English and Arabic, and the menu order follows each page's sort order.

## Where content lives

Page-only content (each page's Hero, Rich Text, AlUla's FAQ and intro) lives in the page's own `./Data` folder, so it is created, translated, published and deleted together with its page. Things several pages or sites use (destinations, offers, airports, regions, the logo image, the footer link list) live in the site's shared `Data/...` folders, so they are edited once and referenced everywhere, including from cargo-halakhalil.
