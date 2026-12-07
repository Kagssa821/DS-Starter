// ds-page-plan: docs/plans/pages/AirbnbClone.md 77a8b03ab85fbc9e441de5068a6f879d8e83121ad19aeaa4e28e1cb96137c987
import { useState } from "react";
import { imageUrl } from "@/assets/images";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Link } from "@/components/Link";
import { Navigation } from "@/components/Navigation";
import { PhotoGallery } from "@/components/PhotoGallery";
import { ReservationCard } from "@/components/ReservationCard";
import { Tabs } from "@/components/Tabs";
import { Text } from "@/components/Text";
import type { PriceLine } from "@/components/ReservationCard/ReservationCard";
import "./ListingDetailPage.css";

const galleryImages: string[] = [
  imageUrl("detailliisting-img-1")!,
  imageUrl("detailliisting-img-2")!,
  imageUrl("detailliisting-img-3")!,
  imageUrl("detailliisting-img-4")!,
  imageUrl("detailliisting-img-5")!,
];

const bedroomImages = [
  { id: "bedroom-1", name: "Bedroom 1", bed: "1 queen bed", image: imageUrl("detailliisting-img-queenbed-1")! },
  { id: "bedroom-2", name: "Bedroom 2", bed: "1 queen bed", image: imageUrl("detailliisting-img-queenbed-2")! },
];

const priceLines: PriceLine[] = [
  { label: "$500 x 5 nights", value: "$2,500" },
  { label: "Long stay discount", value: "-$300", highlight: true },
  { label: "Cleaning fee", value: "$200" },
  { label: "Service fee", value: "$0" },
];

const inspirationPlaces = [
  { place: "Washington", type: "Apartment rentals" },
  { place: "West Palm Beach", type: "Cottage rentals" },
  { place: "Savannah", type: "Villa rentals" },
  { place: "Manhattan", type: "Vacation rentals" },
  { place: "Kansas City", type: "Apartment rentals" },
  { place: "Destin", type: "House rentals" },
  { place: "Amsterdam", type: "Cabin rentals" },
  { place: "St. Petersburg", type: "Vacation rentals" },
  { place: "Las Vegas", type: "House rentals" },
  { place: "Cartagena", type: "Villa rentals" },
  { place: "Milan", type: "Condo rentals" },
  { place: "Pocono Mountains", type: "Monthly rentals" },
  { place: "Sacramento", type: "Apartment rentals" },
  { place: "Jersey City", type: "House rentals" },
  { place: "Broken Bow", type: "Cottage rentals" },
  { place: "Osaka", type: "House rentals" },
  { place: "Sarasota", type: "House rentals" },
];

export default function ListingDetailPage() {
  const [saved, setSaved] = useState(false);

  return (
    <main className="page-ListingDetail">
      {/* Header */}
      <section className="page-ListingDetail__header" data-section="header">
        <Navigation
          key="nav"
          logo={<img src={imageUrl("icon-logo")} alt="Airbnb" className="page-ListingDetail__logo" />}
        />
      </section>

      {/* Title row */}
      <section className="page-ListingDetail__title-row" data-section="title-row">
        <div className="page-ListingDetail__title-row-inner">
          <Text key="title" variant="title" as="h1">
            Private courtyard hanok near Gyeongbokgung 3BR/2BA
          </Text>
          <div className="page-ListingDetail__title-actions">
            <button key="share-btn" className="page-ListingDetail__action-btn" type="button">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M4.5 9v5.25A1.5 1.5 0 006 15.75h6a1.5 1.5 0 001.5-1.5V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M9 3.75l-3.75 3.75M9 3.75l3.75 3.75M9 3.75v7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Share
            </button>
            <button
              key="save-btn"
              className="page-ListingDetail__action-btn"
              type="button"
              onClick={() => setSaved(!saved)}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M9 16.5s-6-5.4-6-9.6a3.6 3.6 0 017.2 0 3.6 3.6 0 017.2 0c0 4.2-6 9.6-6 9.6z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  fill={saved ? "#F6475F" : "none"}
                />
              </svg>
              Save
            </button>
          </div>
        </div>
      </section>

      {/* Photos */}
      <section className="page-ListingDetail__photos" data-section="photos">
        <PhotoGallery key="gallery" images={galleryImages} />
      </section>

      {/* Two-column layout: content + reservation */}
      <div className="page-ListingDetail__columns">
        {/* Left column: main content */}
        <div className="page-ListingDetail__content">
          {/* Summary */}
          <section className="page-ListingDetail__summary" data-section="summary">
            <Text key="summary-type" as="h2" variant="title">
              Entire villa in Seoul, South Korea
            </Text>
            <Text key="summary-specs" tone="secondary">
              6 guests · 3 bedrooms · 6 beds · 2 bathrooms
            </Text>
          </section>

          {/* Guest favourite box */}
          <section className="page-ListingDetail__guest-favourite" data-section="guest-favourite">
            <div className="page-ListingDetail__gf-box">
              <div className="page-ListingDetail__gf-left">
                <div className="page-ListingDetail__gf-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 2l2.4 7.2H22l-6 4.8 2.4 7.2L12 16.4l-6.4 4.8L8 14 2 9.2h7.6L12 2z" fill="#FFB400" />
                  </svg>
                </div>
                <div className="page-ListingDetail__gf-text">
                  <Text key="gf-title" as="p" variant="title">
                    Guest favourite
                  </Text>
                  <Text key="gf-desc" tone="secondary">
                    One of the most loved homes on Airbnb, according to guests
                  </Text>
                </div>
              </div>
              <div className="page-ListingDetail__gf-right">
                <div className="page-ListingDetail__gf-rating">
                  <Text key="gf-rating" as="span" variant="title">
                    4.98
                  </Text>
                  <div className="page-ListingDetail__gf-stars">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M6 0l1.5 4.5H12L8.5 7.2l1.5 4.8L6 9.3 1.5 12l1.5-4.8L0 4.5h4.5L6 0z" fill="currentColor" />
                      </svg>
                    ))}
                  </div>
                </div>
                <Text key="gf-reviews" tone="secondary">
                  487 Reviews
                </Text>
              </div>
            </div>
          </section>

          {/* Highlights */}
          <section className="page-ListingDetail__highlights" data-section="highlights">
            <div className="page-ListingDetail__highlight-item">
              <div className="page-ListingDetail__highlight-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2l2.4 7.2H22l-6 4.8 2.4 7.2L12 16.4l-6.4 4.8L8 14 2 9.2h7.6L12 2z" fill="#FFB400" />
                </svg>
              </div>
              <div className="page-ListingDetail__highlight-text">
                <Text as="p" variant="title">Top 10% of homes</Text>
                <Text tone="secondary">This home is highly ranked based on ratings, reviews and reliability.</Text>
              </div>
            </div>
            <div className="page-ListingDetail__highlight-item">
              <div className="page-ListingDetail__highlight-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" fill="currentColor" />
                </svg>
              </div>
              <div className="page-ListingDetail__highlight-text">
                <Text as="p" variant="title">Near Anmok Beach</Text>
                <Text tone="secondary">Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing.</Text>
              </div>
            </div>
            <div className="page-ListingDetail__highlight-item">
              <div className="page-ListingDetail__highlight-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="currentColor" />
                </svg>
              </div>
              <div className="page-ListingDetail__highlight-text">
                <Text as="p" variant="title">Roomy home with a full kitchen</Text>
                <Text tone="secondary">A roomy private home with a full kitchen gives your group space to cook and settle in.</Text>
              </div>
            </div>
            <div className="page-ListingDetail__highlight-item">
              <div className="page-ListingDetail__highlight-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2l2.4 7.2H22l-6 4.8 2.4 7.2L12 16.4l-6.4 4.8L8 14 2 9.2h7.6L12 2z" fill="#FFB400" />
                </svg>
              </div>
              <div className="page-ListingDetail__highlight-text">
                <Text as="p" variant="title">Guests praise the cleanliness</Text>
                <Text tone="secondary">Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home.</Text>
              </div>
            </div>
            <div className="page-ListingDetail__highlight-item">
              <div className="page-ListingDetail__highlight-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" fill="currentColor" />
                  <path d="M4 20c0-4 4-7 8-7s8 3 8 7" fill="currentColor" />
                </svg>
              </div>
              <div className="page-ListingDetail__highlight-text">
                <Text as="p" variant="title">Hosted by Host</Text>
                <Text tone="secondary">Superhost · 6 years hosting</Text>
              </div>
            </div>
            <Link key="hl-link">
              <div className="page-ListingDetail__highlight-link">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M8 5v3.5M8 10.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Learn more about summaries
              </div>
            </Link>
          </section>

          {/* Translation notice */}
          <section className="page-ListingDetail__translation" data-section="translation">
            <div className="page-ListingDetail__translation-box">
              <Text key="trans-notice">
                Some info has been automatically translated.
              </Text>
              <Link key="trans-link">Show original</Link>
            </div>
          </section>

          {/* About this place */}
          <section className="page-ListingDetail__about" data-section="about">
            <Text key="about-title" variant="title" as="h2">
              About this place
            </Text>
            <div className="page-ListingDetail__about-text">
              <Text key="about-text" as="p">
                Your own two-story hanok and courtyard in Guran-dong, a quiet local neighborhood at the foot of Inwangsan. The whole house is for your group only.
              </Text>
              <Text as="p">
                3 bedrooms · 2 baths · up to 6 guests · self check-in · free parking for 1 car.
              </Text>
              <Text as="p">
                Bus stop: 1–3 min walk. Gyeongbokgung: 10–15 min by bus, with Seoul spreading out below as you ride into the city. Changdeokgung Palace (5 min on foot) is where the Seoul City Wall trails meet...
              </Text>
            </div>
            <Button key="about-btn" variant="secondary">Show more</Button>
          </section>

          {/* Where you'll sleep */}
          <section className="page-ListingDetail__sleep" data-section="sleep">
            <Text key="sleep-title" variant="title" as="h2">
              Where you'll sleep
            </Text>
            <div className="page-ListingDetail__bedrooms">
              {bedroomImages.map((bedroom) => (
                <Card key={bedroom.id} className="page-ListingDetail__bedroom-card">
                  <img src={bedroom.image} alt={bedroom.name} className="page-ListingDetail__bedroom-img" />
                  <Text as="p" variant="title">{bedroom.name}</Text>
                  <Text tone="secondary">{bedroom.bed}</Text>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* Right column: sticky reservation card */}
        <aside className="page-ListingDetail__sidebar">
          <div className="page-ListingDetail__reservation-sticky">
            <ReservationCard
              key="res-card"
              oldPrice="$500"
              price="$440"
              rating="4.99"
              reviewCount="337"
              checkIn="2/6/2023"
              checkOut="2/11/2023"
              guests="1 guest"
              priceLines={priceLines}
              totalLabel="Total before taxes"
              totalValue="$2,400"
              noticeText="You won't be charged yet"
              onReserve={() => { window.location.href = "/"; }}
            />
            <div className="page-ListingDetail__report-wrap">
              <Link key="res-report" className="page-ListingDetail__report-link">
                <svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M6 0C6.5272 0 6.9591 0.40794 6.99725 0.92537L7 1V2H12.5C12.8126 2 13.0435 2.28164 12.9935 2.58107L12.9808 2.63736L12.0195 6L12.9808 9.36265C13.0613 9.64445 12.8841 9.92515 12.613 9.9873L12.5576 9.99675L12.5 10H7C6.4728 10 6.0409 9.59205 6.00275 9.07465L6 9V8H1V14H0V0H6ZM7 3H6V7H7V3Z" fill="#6C6C6C"/>
                </svg>
                Report this listing
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Inspiration */}
      <section className="page-ListingDetail__inspiration" data-section="inspiration">
        <Text key="inspiration-title" variant="title" as="h2">
          Inspiration for future getaways
        </Text>
        <Tabs
          key="inspiration-tabs"
          items={[
            { id: "popular", label: "Popular", content: null },
            { id: "arts-culture", label: "Arts & culture", content: null },
            { id: "beach", label: "Beach", content: null },
            { id: "mountains", label: "Mountains", content: null },
            { id: "outdoors", label: "Outdoors", content: null },
            { id: "things-to-do", label: "Things to do", content: null },
            { id: "travel-tips-inspiration", label: "Travel tips & inspiration", content: null },
            { id: "airbnb-friendly-apartments", label: "Airbnb-friendly apartments", content: null },
          ]}
          defaultTab="popular"
        />
        <div className="page-ListingDetail__inspiration-links">
          {inspirationPlaces.map((item) => (
            <Link key={item.place}>
              <span className="page-ListingDetail__inspiration-place">{item.place}</span>
              <span className="page-ListingDetail__inspiration-type">{item.type}</span>
            </Link>
          ))}
          <Link className="page-ListingDetail__inspiration-btn">
            Show more
            <svg width="11" height="7" viewBox="0 0 11 7" fill="none" aria-hidden="true">
              <path d="M9.70703 0.707031L5.46953 4.94453C5.39943 5.01324 5.30519 5.05173 5.20703 5.05173C5.10887 5.05173 5.01463 5.01324 4.94453 4.94453L0.707031 0.707031" strokeWidth="2" stroke="#222222"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer - same as Home page */}
      <footer className="page-ListingDetail__footer" data-section="footer">
        <div className="page-ListingDetail__footer-columns">
          <div>
            <Text variant="body-sm" as="p"><strong>Support</strong></Text>
            <Link>Help Center</Link>
            <Link>AirCover</Link>
            <Link>Anti-discrimination</Link>
            <Link>Disability support</Link>
            <Link>Cancellation options</Link>
            <Link>Report neighborhood concern</Link>
          </div>
          <div>
            <Text variant="body-sm" as="p"><strong>Hosting</strong></Text>
            <Link>Airbnb your home</Link>
            <Link>AirCover for Hosts</Link>
            <Link>Hosting resources</Link>
            <Link>Community forum</Link>
            <Link>Hosting responsibly</Link>
            <Link>Airbnb-friendly apartments</Link>
            <Link>Join a free Hosting class</Link>
          </div>
          <div>
            <Text variant="body-sm" as="p"><strong>Airbnb</strong></Text>
            <Link>2026 Summer Release</Link>
            <Link>Newsroom</Link>
            <Link>Careers</Link>
            <Link>Investors</Link>
            <Link>Gift cards</Link>
            <Link>Airbnb.org emergency stays</Link>
          </div>
        </div>
        <div className="page-ListingDetail__footer-bottom">
          <Text>© 2026 Airbnb, Inc.</Text>
          <div className="page-ListingDetail__footer-bottom-links">
            <Link>Privacy</Link>
            <Link>Terms</Link>
            <Link>Your Privacy Choices</Link>
            <Link>English (US)</Link>
            <Link>₩ KRW</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
