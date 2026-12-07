---
kind: page
site: AirbnbClone
revision: 27
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png; my-website/figma/ListingDetail.png
facts_complete: true
open_questions: 0
---

# Website assembly plan

## Pages

| Page | Route | Title |
|---|---|---|
| Home | / | Start Your Trip with Airbnb |
| ListingDetail | /listing | Private courtyard hanok near Gyeongbokgung 3BR/2BA |

## Catalog

```page-spec
{
  "title": "AirbnbClone",
  "locale": "en",
  "catalog": {
    "Navigation": {
      "codeHash": "639a947252c6f5a3a2ee25e2206cdfc971d914f6725b5d4491aab6f579c32725",
      "cssHash": "152f6cb3c3282d21f66b9aad6262de7c9ec4416939769c12f1cfcf85d83ec1af",
      "dependencyHash": "01af1e3a769720470654971a23254ca50cabd5de38689438e626f12b3bc42011",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "SearchBar": {
      "codeHash": "19aaf93f9adbc780767d4ebd02f05c438ebd97396536855b666e7c2d1b467165",
      "cssHash": "21e1f521be2dc82a65ab35683bc2b099c0425f618924d6d6ca246cc1050adc64",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "DestinationCard": {
      "codeHash": "5257ef4fde8d3a762c9d40fbac7467c9e877e5333b6782d0b2333b218ed33c7c",
      "cssHash": "6bdcd0a6140ed26d87a5cc549bf962e388172653d2bd4f95db470700c903c001",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "ListingCard": {
      "codeHash": "8a4e0b50be2db561940d6732a8d07eea8c1328c5edc9b7f9e7f74e6d86e2c1a2",
      "cssHash": "b4c134c9f6c2776449e2b4332a3fbd4075526fd16a562b98904e2ac33b7d4328",
      "dependencyHash": "46356529b9f08a57270fb0ddaaf080ddd6647047861dcdd9dffab4ab9022167d",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "Button": {
      "codeHash": "5fcab13b9771bb79c4c266d5dc3fea6fc62136825eef626e29aaab61402720d3",
      "cssHash": "2963c9f5ae175023a86a207353c30be819dfcbfe90debb5c81e39f48b27aedf4",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "Icon": {
      "codeHash": "b1dea3d1ba435fed9971acfdfcfabc13406de26beaf0b48f038178cceeb3a525",
      "cssHash": "90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "PhotoGallery": {
      "codeHash": "3d999467978333a08bef8ddb65d66860b33273bab29e82f80610474042ea2b0d",
      "cssHash": "a1058e75f5f07082a179bf3f52e897fa95d9130354c48159100bac55ac624dd0",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "ReservationCard": {
      "codeHash": "1661a241503d094da25c23b100b0d7e83cdcc078e93b125de620a5539b406fe4",
      "cssHash": "5dd57f427ac80f9a81654dcf8b964dd3c6a73f96752afb10f7cda9b7a08a65b1",
      "dependencyHash": "46356529b9f08a57270fb0ddaaf080ddd6647047861dcdd9dffab4ab9022167d",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    },
    "Card": {
      "codeHash": "b6afb317afa6409944b9d912c0c8bd012619c0225ba66d04d2605593e1223676",
      "cssHash": "4622b6439ee7ace70d3b7e59094db2302975d8bf1de951f810a8c22feabf1c36",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "c8c2091425e7fd03d9c24267cfd26cdc968f5dc5f54a055cc7a68ed5fa7e8149"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Start Your Trip with Airbnb",
      "evidence": "my-docs/specs/plan.md (Home sections); my-website/figma/Home.png",
      "responsive": "Desktop-first 1440px, max content 1280px, 4 cards per row",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "header-logo",
              "image": "icon-logo",
              "alt": "Airbnb"
            },
            {
              "id": "header-host-link",
              "component": "Link",
              "props": {},
              "children": ["Become a Host"],
              "states": ["default"]
            },
            {
              "id": "header-globe",
              "component": "IconButton",
              "props": {
                "label": "Choose language"
              },
              "states": ["default"]
            },
            {
              "id": "header-user",
              "component": "IconButton",
              "props": {
                "label": "User menu"
              },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-tabs",
              "component": "Tabs",
              "props": {
                "items": [
                  {
                    "id": "all",
                    "label": "All",
                    "content": null
                  },
                  {
                    "id": "homes",
                    "label": "Homes",
                    "content": null
                  },
                  {
                    "id": "hotels",
                    "label": "Hotels",
                    "content": null
                  },
                  {
                    "id": "experience",
                    "label": "Experience",
                    "content": null
                  },
                  {
                    "id": "services",
                    "label": "Services",
                    "content": null
                  }
                ],
                "defaultTab": "all"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "hero-title",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h1"
              },
              "children": [
                "Start Your Trip with Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hero-search",
              "component": "SearchBar",
              "states": [
                "default"
              ],
              "props": {
                "whereLabel": "Where",
                "wherePlaceholder": "Search destinations",
                "datesLabel": "Check-in & out",
                "datesPlaceholder": "Add dates",
                "guestsLabel": "How many guest",
                "guestsPlaceholder": "Add guests"
              }
            }
          ]
        },
        {
          "id": "destinations",
          "items": [
            {
              "id": "dest-title",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h2"
              },
              "children": [
                "Destinations for you"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-cards",
              "component": "DestinationCard",
              "states": [
                "default"
              ],
              "props": {}
            }
          ]
        },
        {
          "id": "seoul",
          "items": [
            {
              "id": "seoul-title",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h2"
              },
              "children": [
                "Popular Seoul neighborhoods"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "seoul-tags",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Hotels"
              ]
            },
            {
              "id": "seoul-tag-motel",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Motel"
              ]
            },
            {
              "id": "seoul-tag-guesthouse",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Guesthouse"
              ]
            },
            {
              "id": "seoul-tag-resort",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Resort"
              ]
            },
            {
              "id": "seoul-cards",
              "component": "ListingCard",
              "states": [
                "default"
              ],
              "props": {}
            }
          ]
        },
        {
          "id": "kl",
          "items": [
            {
              "id": "kl-title",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h2"
              },
              "children": [
                "Popular Kuala Lumpur neighborhoods"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "kl-tags",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Hotels"
              ]
            },
            {
              "id": "kl-tag-motel",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Motel"
              ]
            },
            {
              "id": "kl-tag-guesthouse",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Guesthouse"
              ]
            },
            {
              "id": "kl-tag-resort",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Resort"
              ]
            },
            {
              "id": "kl-cards",
              "component": "ListingCard",
              "states": [
                "default"
              ],
              "props": {}
            }
          ]
        },
        {
          "id": "fukuoka",
          "items": [
            {
              "id": "fukuoka-title",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h2"
              },
              "children": [
                "Popular Fukuoka neighborhoods"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "fukuoka-tags",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Hotels"
              ]
            },
            {
              "id": "fukuoka-tag-motel",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Motel"
              ]
            },
            {
              "id": "fukuoka-tag-guesthouse",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Guesthouse"
              ]
            },
            {
              "id": "fukuoka-tag-resort",
              "component": "Tag",
              "states": [
                "default"
              ],
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Resort"
              ]
            },
            {
              "id": "fukuoka-cards",
              "component": "ListingCard",
              "states": [
                "default"
              ],
              "props": {}
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h2"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": null
                  },
                  {
                    "id": "arts-culture",
                    "label": "Arts & culture",
                    "content": null
                  },
                  {
                    "id": "beach",
                    "label": "Beach",
                    "content": null
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": null
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": null
                  },
                  {
                    "id": "things-to-do",
                    "label": "Things to do",
                    "content": null
                  },
                  {
                    "id": "travel-tips-inspiration",
                    "label": "Travel tips & inspiration",
                    "content": null
                  },
                  {
                    "id": "airbnb-friendly-apartments",
                    "label": "Airbnb-friendly apartments",
                    "content": null
                  }
                ],
                "defaultTab": "popular"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-links",
              "component": "Link",
              "states": [
                "default"
              ],
              "props": {}
            },
            {
              "id": "inspiration-btn",
              "component": "Button",
              "states": [
                "default"
              ],
              "props": {
                "variant": "secondary"
              },
              "children": [
                "Show more"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-columns",
              "component": "Link",
              "props": {},
              "children": [
                "Support",
                "Hosting",
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-bottom",
              "component": "Text",
              "props": {},
              "children": [
                "© 2026 Airbnb, Inc.",
                "Privacy",
                "Terms",
                "Your Privacy Choices",
                "English (US)",
                "₩ KRW"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "seoul": {
          "grid-template-columns": "repeat(4,1fr)"
        },
        "kl": {
          "grid-template-columns": "repeat(4,1fr)"
        },
        "fukuoka": {
          "grid-template-columns": "repeat(4,1fr)"
        },
        "inspiration": {
          "grid-template-columns": "repeat(3,1fr)"
        },
        "footer": {
          "grid-template-columns": "repeat(3,1fr)"
        }
      },
      "media": []
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "title": "Private courtyard hanok near Gyeongbokgung 3BR/2BA",
      "evidence": "my-docs/specs/plan.md (ListingDetail sections); my-website/figma/ListingDetail.png",
      "responsive": "Desktop-first 1440px, max content 1280px",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "nav",
              "component": "Navigation",
              "props": {},
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "title-row",
          "items": [
            {
              "id": "title",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h1"
              },
              "children": [
                "Private courtyard hanok near Gyeongbokgung 3BR/2BA"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "share-btn",
              "component": "IconButton",
              "props": {
                "label": "Share"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "save-btn",
              "component": "IconButton",
              "props": {
                "label": "Save"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "photos",
          "items": [
            {
              "id": "gallery",
              "component": "PhotoGallery",
              "props": {},
              "children": [
                "Show all"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "summary",
          "items": [
            {
              "id": "summary-type",
              "component": "Text",
              "props": {},
              "children": [
                "Entire villa in Seoul, South Korea"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "summary-specs",
              "component": "Text",
              "props": {},
              "children": [
                "6 guests · 3 bedrooms · 6 beds · 2 bathrooms"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "guest-favourite",
          "items": [
            {
              "id": "gf-title",
              "component": "Text",
              "props": {},
              "children": [
                "Guest favourite"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "gf-desc",
              "component": "Text",
              "props": {},
              "children": [
                "One of the most loved homes on Airbnb, according to guests"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "gf-rating",
              "component": "Text",
              "props": {},
              "children": [
                "4.98"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "gf-reviews",
              "component": "Text",
              "props": {},
              "children": [
                "487 Reviews"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "highlights",
          "items": [
            {
              "id": "hl-top",
              "component": "Text",
              "props": {},
              "children": [
                "Top 10% of homes",
                "Near Anmok Beach",
                "Roomy home with a full kitchen",
                "Guests praise the cleanliness"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hl-host",
              "component": "Text",
              "props": {},
              "children": [
                "Hosted by Host",
                "Superhost",
                "6 years hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hl-link",
              "component": "Link",
              "props": {},
              "children": [
                "Learn more about summaries"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "translation",
          "items": [
            {
              "id": "trans-notice",
              "component": "Text",
              "props": {},
              "children": [
                "Some info has been automatically translated."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "trans-link",
              "component": "Link",
              "props": {},
              "children": [
                "Show original"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "about",
          "items": [
            {
              "id": "about-title",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h2"
              },
              "children": [
                "About this place"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "about-text",
              "component": "Text",
              "props": {},
              "states": [
                "default"
              ],
              "children": [
                "Stay description text."
              ]
            },
            {
              "id": "about-btn",
              "component": "Button",
              "props": {
                "variant": "secondary"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "sleep",
          "items": [
            {
              "id": "sleep-title",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h2"
              },
              "children": [
                "Where you'll sleep"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bedroom-1",
              "component": "Card",
              "props": {},
              "children": [
                "Bedroom 1",
                "1 queen bed"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bedroom-2",
              "component": "Card",
              "props": {},
              "children": [
                "Bedroom 2",
                "1 queen bed"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "reservation",
          "items": [
            {
              "id": "res-card",
              "component": "ReservationCard",
              "states": [
                "default"
              ],
              "props": {
                "oldPrice": "$500",
                "price": "$440",
                "rating": "4.99",
                "reviewCount": "337",
                "checkIn": "2/6/2023",
                "checkOut": "2/11/2023",
                "guests": "1 guest",
                "totalLabel": "Total before taxes",
                "totalValue": "$2,400",
                "noticeText": "You won't be charged yet"
              }
            },
            {
              "id": "res-report",
              "component": "Link",
              "props": {},
              "children": [
                "리스팅 신고하기"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": {
                "variant": "title",
                "as": "h2"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": null
                  },
                  {
                    "id": "arts-culture",
                    "label": "Arts & culture",
                    "content": null
                  },
                  {
                    "id": "beach",
                    "label": "Beach",
                    "content": null
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": null
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": null
                  },
                  {
                    "id": "things-to-do",
                    "label": "Things to do",
                    "content": null
                  },
                  {
                    "id": "travel-tips-inspiration",
                    "label": "Travel tips & inspiration",
                    "content": null
                  },
                  {
                    "id": "airbnb-friendly-apartments",
                    "label": "Airbnb-friendly apartments",
                    "content": null
                  }
                ],
                "defaultTab": "popular"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-links",
              "component": "Link",
              "states": [
                "default"
              ],
              "props": {}
            },
            {
              "id": "inspiration-btn",
              "component": "Button",
              "states": [
                "default"
              ],
              "props": {
                "variant": "secondary"
              },
              "children": [
                "Show more"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-columns",
              "component": "Link",
              "props": {},
              "children": [
                "Support",
                "Hosting",
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-bottom",
              "component": "Text",
              "props": {},
              "children": [
                "© 2026 Airbnb, Inc.",
                "Privacy",
                "Terms",
                "Your Privacy Choices",
                "English (US)",
                "₩ KRW"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {},
      "media": []
    }
  ]
}
```

## Q&A

| Topic | Sourced facts | AI interpretation | Student decision |
|---|---|---|---|
| Pages, routes, titles | my-docs/specs/plan.md | 2 pages: Home (/) and ListingDetail (/listing) | Confirmed |
| Sections and copy | my-docs/specs/plan.md sections table | All copy matches spec exactly | Confirmed |
| Parts per section | my-docs/specs/plan.md Parts column | Uses approved components only | Confirmed |
| Data and actions | my-docs/specs/plan.md Data section | Demo data, display-only interactions | Confirmed |
| Images | No matching pictures in my-assets/images for page content | Pages use component props for data, no image items | Confirmed |
| Figma screens | my-website/figma/Home.png, ListingDetail.png | Used as evidence reference | Confirmed |

| Question ID | Decision needed | Student answer | Status |
|---|---|---|---|
| — | No open questions — all sourced from approved spec | — | 0 open |
