# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/A55ar73zo2RFE6QUOLX8Ad/Airbnb-UI-Kit--Community-
- Mood words: Clean, warm, inviting

### Token intent

- Main action: Resolved by Figma tokens (imported via `pnpm ds:figma`)
- Text: Resolved by Figma tokens (imported via `pnpm ds:figma`)
- Notes from the documents: Colors and fonts come from the Figma file.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Button | Reserve button on Listing Detail, Show more button in Inspiration | Story 3, Story 5 |
| Tabs | Service tabs in Hero, Inspiration tabs, neighborhood chips (Hotels/Motel/Guesthouse/Resort) | Story 1, Story 2, Story 5 |
| Link | Footer links, Inspiration place links, "Become a Host" link, "Show original" link, report listing link | Story 1, Story 5 |
| IconButton | Globe button, menu button, Share button, Save button in Header/Title row | Story 3, Story 4 |
| Icon | Globe icon, share icon, heart icon, flag icon, social icons | Story 3, Story 4 |
| Text | All headings, labels, body copy across both pages | All stories |
| Card | Stay cards in neighborhoods, destination cards, bedroom cards | Story 1, Story 3 |
| ListingCard | Stay cards in Popular neighborhoods sections | Story 1 |
| Tag | Filter chips (Hotels, Motel, Guesthouse, Resort) in neighborhood sections | Story 1 |
| SearchBar | Build from Figma — multi-field search bar with Where/Check-in/Guests fields | Story 2 |
| DestinationCard | Build from Figma — horizontally scrolling destination cards | Story 1 |
| PhotoGallery | Build from Figma (node 340-6330) — 1-big-plus-4-small photo grid with Show all button | Story 3 |
| ReservationCard | Build from Figma (node 238-2547) — booking card with date/guest pickers and price breakdown | Story 3 |
| Navigation | Build from Figma (node 239-2831) — top bar with logo, search pill ("Anywhere" / "Any week" / "Add guests"), globe button and menu button | Story 1, Story 3 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Start Your Trip with Airbnb | Showing a search bar, Destinations for you, Popular Seoul/KL/Fukuoka neighborhoods | Story 1, Story 2, Story 5 |
| ListingDetail | /listing | Private courtyard hanok near Gyeongbokgung 3BR/2BA | Showing one stay with its photos, details, bedrooms and price | Story 3, Story 4 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation (build from Figma, node 239-2831) | Search pill: "Anywhere", "Any week", "Add guests". "Become a Host" |
| Hero | Tabs, SearchBar (build from Figma) | Title: "Start Your Trip with Airbnb". Tabs: "All" (selected), "Hotels", "Experience", "Services". Search fields: "Where" / "Search destinations", "Check-in & out" / "Add dates", "How many guest" / "Add guests" |
| Destinations for you | DestinationCard (build from Figma) | Destination title and description, "Checks more ->" |
| Popular Seoul neighborhoods | Tag, ListingCard | Title: "Popular Seoul neighborhoods". Chips: "Hotels" (selected), "Motel", "Guesthouse", "Resort" |
| Popular Kuala Lumpur neighborhoods | Tag, ListingCard | Title: "Popular Kuala Lumpur neighborhoods". Chips: "Hotels" (selected), "Motel", "Guesthouse", "Resort" |
| Popular Fukuoka neighborhoods | Tag, ListingCard | Title: "Popular Fukuoka neighborhoods". Chips: "Hotels" (selected), "Motel", "Guesthouse", "Resort" |
| Inspiration | Tabs, Link, Button | Title: "Inspiration for future getaways". Tabs: "Popular" (selected), "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments". Button: "Show more" |
| Footer | Link, Icon, Text | Columns: "Support", "Hosting", "Airbnb". Bottom: "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩ KRW" |

#### ListingDetail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Navigation (build from Figma, node 239-2831) | Search pill: "Anywhere", "Any week", "Add guests". "Become a Host" |
| Title row | Text, Button, IconButton | "Private courtyard hanok near Gyeongbokgung 3BR/2BA". Buttons: "Share", "Save" |
| Photos | PhotoGallery (build from Figma, node 340-6330) | Button: "Show all" |
| Summary | Text | "Entire villa in Seoul, South Korea", "6 guests · 3 bedrooms · 6 beds · 2 bathrooms" |
| Guest favourite box | Icon, Text | "Guest favourite", "One of the most loved homes on Airbnb, according to guests", "4.98", "487", "Reviews" |
| Highlights | Icon, Text | "Top 10% of homes", "Near Anmok Beach", "Roomy home with a full kitchen", "Guests praise the cleanliness", "Hosted by Host", "Superhost", "6 years hosting". Link: "Learn more about summaries" |
| Translation notice | Text | "Some info has been automatically translated.", "Show original" |
| About this place | Text, Button | Stay description text. Button: "Show more" |
| Where you'll sleep | Card | Title: "Where you'll sleep". Bedrooms: "Bedroom 1" / "1 queen bed", "Bedroom 2" / "1 queen bed" |
| Reservation card | ReservationCard (build from Figma, node 238-2547), Link | Price: "$500" crossed out, "$440" "night". "4.99", "337 reviews". Labels: "CHECK-IN", "CHECKOUT", "GUESTS". Values: "2/6/2023", "2/11/2023", "1 guest". Button: "Reserve". Text: "You won't be charged yet". Price lines: "$2,500", "-$300", "$200", "$0", "Total before taxes" "$2,400". Link: "리스팅 신고하기" |
| Inspiration | Tabs, Link, Button | Same as Home page |
| Footer | Link, Icon, Text | Same as Home page |

### Data and actions

- Home page stays: demo data — Groveland, California · Yosemite National Park · Oct 23–28 · $289/night · 4.91
- Home page destinations: demo data — tiny house, tiny farm · CANCELED · Reservation code: XMPQKAPZ6D
- Inspiration places: demo data — 17 place links (Washington, West Palm Beach, Savannah, Manhattan, Kansas City, Destin, Amsterdam, St. Petersburg, Las Vegas, Cartagena, Milan, Pocono Mountains, Sacramento, Jersey City, Broken Bow, Osaka, Sarasota)
- Listing Detail bedrooms: demo data — Bedroom 1 (1 queen bed), Bedroom 2 (1 queen bed)
- Listing Detail price lines: demo data — $500 × 5 nights = $2,500, Long stay discount −$300, Cleaning fee $200, Service fee $0, Total $2,400
- Search bar: filters displayed stays by place name; no match shows "No stays found."
- Heart icons: toggle full/empty on click, not saved after reload
- Service tabs and chips: switch selected state on click, content does not change
- Inspiration tabs: switch selected state on click, list does not change
- "Reserve" button: goes to /booking
