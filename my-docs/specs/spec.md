# Spec: Accommodation Browsing Site

## User stories

### Story 1 — Browse stays by destination (Priority: P1)

As a visitor, I want to browse available stays on the Home page so that I can find accommodation for my trip.

Why P1: The Home page is the main entry point showing stays across multiple destinations.

Acceptance scenarios:

1. Given I am on the Home page, When the page loads, Then I see "Popular Seoul neighborhoods", "Popular Kuala Lumpur neighborhoods" and "Popular Fukuoka neighborhoods" sections each with 4 stay cards.
2. Given I am on the Home page, When I look at a stay card, Then I see a picture, heart icon, picture dots, place name, area, dates, price per night and rating.

### Story 2 — Search for a destination (Priority: P1)

As a visitor, I want to type a place name and search so that I can filter stays by destination.

Why P1: The Hero search bar is the main search entry point on the Home page.

Acceptance scenarios:

1. Given I am on the Home page, When I type a place in the "Where" field and click the search button, Then only stay cards whose place matches the typed word are shown.
2. Given no stays match my search, When I click the search button, Then I see "No stays found."

### Story 3 — View listing details (Priority: P1)

As a visitor, I want to see full details of a listing so that I can decide whether to book it.

Why P1: The Listing Detail page shows photos, description, bedrooms, highlights and pricing for one stay.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When the page loads, Then I see the stay title, 5 photos, summary ("Entire villa in Seoul, South Korea"), guest favourite box, 5 highlights, "About this place" text, "Where you'll sleep" with 2 bedroom cards, and a reservation card with pricing.
2. Given I am on the Listing Detail page, When I look at the reservation card, Then I see the old price crossed out, current price per night, rating, reviews, check-in/checkout/guests boxes, "Reserve" button, and price breakdown.

### Story 4 — Save a favourite (Priority: P2)

As a visitor, I want to click a heart icon to save or unsave a stay so that I can mark stays I like.

Acceptance scenarios:

1. Given I am on the Home page or Listing Detail page, When I click a heart icon, Then the heart turns full (saved) or empty (unsaved).
2. Given I saved a stay, When I reload the page, Then the heart is empty again (not saved after reload).

### Story 5 — Explore inspiration content (Priority: P2)

As a visitor, I want to browse inspiration places so that I can discover future getaway ideas.

Acceptance scenarios:

1. Given I am on the Home page or Listing Detail page, When I look at the Inspiration section, Then I see 8 tabs with "Popular" selected and 17 place links in 6 columns.
2. Given I am on the Home page, When I click a different inspiration tab, Then the tab selection changes but the list does not change.

## Edge cases

- Search with no matching stays: show "No stays found."

## Functional requirements

- FR-001: The site MUST display stay cards with place, area, dates, price and rating matching the Figma design.
- FR-002: The site MUST display destination cards with title, picture and description matching the Figma design.
- FR-003: The search bar MUST filter displayed stays by place name when the search button is clicked.
- FR-004: Heart icons MUST toggle between full and empty on click.
- FR-005: Service tabs and chips MUST switch selected state on click without changing other content.
- FR-006: Inspiration tabs MUST switch selected state on click without changing the place list.
- FR-007: All page copy MUST match the exact words in the documents.

## Key entities

- Stay: place, area, dates, price per night, rating, picture
- Destination: title, picture, description
- Inspiration place: place name, rental type
- Bedroom: name, bed type, picture
- Highlight: title, text, picture

## Success criteria

- SC-001: The Home page shows all sections (Header, Hero, Destinations, 3 neighborhoods, Inspiration, Footer) matching the Figma design.
- SC-002: The Listing Detail page shows all sections (Header, Title row, Photos, Summary, Guest favourite, Highlights, Translation notice, About this place, Where you'll sleep, Reservation card, Inspiration, Footer) matching the Figma design.
- SC-003: Search filters stays by place name; no matches show "No stays found."
- SC-004: Heart icons toggle on click and reset after page reload.

## Clarifications

### Session 2026-12-05

- Q: What is this website in one sentence? → A vacation rental marketplace (chosen in chat)
- Q: Who is this website for? → Travelers looking for stays (chosen in chat)
- Q: What three mood words describe the look? → Clean, warm, inviting (chosen in chat)
- Q: SearchBar — no kit part for multi-field search bar → Build from Figma (chosen in chat)
- Q: DestinationCard — no kit part for scrolling destination cards → Build from Figma (chosen in chat)
- Q: PhotoGallery — no kit part for photo grid → Build from Figma, node 340-6330 (chosen in chat)
- Q: ReservationCard — no kit part for booking card → Build from Figma, node 238-2547 (chosen in chat)
- Q: What brand voice and tone? → Friendly and helpful (chosen in chat)
- Q: What features or pages are out of scope? → Left blank for now (chosen in chat)
- Q: What is the name of this website? → Airbnb Clone (chosen in chat)
- Q: What features or pages are out of scope? → Nothing out of scope (chosen in chat)
- Q: Host name in Highlights → Show "Host" as a generic label (chosen in chat)
- Q: Main action color / text colors → Resolved by Figma tokens (chosen in chat)
