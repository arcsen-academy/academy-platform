```
Home
├── Destinations (landing)
│   ├── AlUla (destination page)
│   ├── Jeddah (destination page)
│   ├── Riyadh (destination page)
│   ├── Muscat (destination page)
│   ├── Petra (destination page)
│   └── Amman (destination page)
|
├── Offers (landing, Offer Cards)
|
├── Travel info (landing)
│   ├── Baggage (content page)
│   └── Check-in (content page)
|
├── About us (content page)
└── Contact (content page + form)
```

| Page | Page template | Page design | Main components | Where its content lives |
| --- | --- | --- | --- | --- |
| About us | Content page | Content design | Hero, FAQ | `./Data/Heroes`, `./Data` |
| Contact | Content page | Content design | Form | |
| Destinations | Landing page | Landing design | Rich Text linking to all destination pages | |
| AlUla | Destination page | Destination design | Hero, OfferCard | `./Data/Heroes`, `./Data/Offers` |
| Jeddah | Destination page | Destination design | Hero, OfferCard | `./Data/Heroes`, `./Data/Offers` |
| Riyadh | Destination page | Destination design | Hero, OfferCard | `./Data/Heroes`, `./Data/Offers` |
| Muscat | Destination page | Destination design | Hero, OfferCard | `./Data/Heroes`, `./Data/Offers` |
| Petra | Destination page | Destination design | Hero, OfferCard | `./Data/Heroes`, `./Data/Offers` |
| Amman | Destination page | Destination design | Hero, OfferCard | `./Data/Heroes`, `./Data/Offers` |
| Offers | Landing page | Landing design | OfferCards for all destinations | `./Data/Offers` |
| Travel info | Landing page | Landing design | Hero, Rich Text linking to Baggage and Check-in | `./Data/Heroes` |
| Baggage | Content page | Content design | Hero | `./Data/Heroes` |
| Check-in | Content page | Content design | Hero | `./Data/Heroes` |
