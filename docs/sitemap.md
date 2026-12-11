# Falcon Air sitemap, mohamedhosny

Base path: /sitecore/content/mohamedhosny/falcon-mohamedhosny

```text
Home
├── destinations (landing)
│   └── alula · jeddah · riyadh · muscat · petra · amman (destination pages)
├── offers (landing, Offer Cards)
├── travel-info (landing)
│   └── baggage · check-in (content pages)
├── about-us (content page)
└── contact (content page + form, Part 6)
```

| Page | Page template | Page design | Main components | Where its content lives |
|---|---|---|---|---|
| Home | Landing Page | Landing design | Hero, Rich Text, links to sections | Hero: Home/Data |
| Destinations | Landing Page | Landing design | Hero, links to destination pages | Hero: ./Data |
| AlUla | Destination Page | Destination design | Hero, Rich Text intro, Offer Cards, FAQ | Hero and FAQ: ./Data; offers: Data/Offers |
| Jeddah | Destination Page | Destination design | Hero, Rich Text intro, Offer Cards | Hero: ./Data; offers: Data/Offers |
| Riyadh | Destination Page | Destination design | Hero, Rich Text intro, Offer Cards | Hero: ./Data; offers: Data/Offers |
| Muscat | Destination Page | Destination design | Hero, Rich Text intro, Offer Cards | Hero: ./Data; offers: Data/Offers |
| Petra | Destination Page | Destination design | Hero, Rich Text intro, Offer Cards | Hero: ./Data; offers: Data/Offers |
| Amman | Destination Page | Destination design | Hero, Rich Text intro, Offer Cards | Hero: ./Data; offers: Data/Offers |
| Offers | Landing Page | Landing design | Hero, Offer Cards | Hero: ./Data; offers: Data/Offers |
| Travel info | Landing Page | Landing design | Hero, links to Baggage and Check-in | Hero: ./Data |
| Baggage | Content Page | Content design | Hero, Rich Text | Hero and text: ./Data |
| Check-in | Content Page | Content design | Hero, Rich Text | Hero and text: ./Data |
| About us | Content Page | Content design | Hero, Rich Text | Hero and text: ./Data |
| Contact | Content Page | Content design | Hero, Rich Text, Form | Hero and text: ./Data; form: Forms (Contact mohamedhosny) |

## Insert options decision
Destinations and Travel info share the Landing Page template but need different children. I set insert options on each item instead of the template, which avoids a second landing template. The trade-off is that item-level options override the template and must be maintained per item.

## Page design mapping path
(fill in at 3.3: the place where you map each template to its design)