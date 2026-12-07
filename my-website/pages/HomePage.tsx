// ds-page-plan: docs/plans/pages/AirbnbClone.md 77a8b03ab85fbc9e441de5068a6f879d8e83121ad19aeaa4e28e1cb96137c987
import { imageUrl } from "@/assets/images";
import { Button } from "@/components/Button";
import { DestinationCard } from "@/components/DestinationCard";
import { IconButton } from "@/components/IconButton";
import { Link } from "@/components/Link";
import { ListingCard } from "@/components/ListingCard";
import { SearchBar } from "@/components/SearchBar";
import { Tabs } from "@/components/Tabs";
import { Tag } from "@/components/Tag";
import { Text } from "@/components/Text";
import "./HomePage.css";

export default function HomePage() {
  const destinations = [
    { id: "tokyo", destination: "Tokyo", title: "Energetic City", image: imageUrl("desctination-tokyo") },
    { id: "osaka", destination: "Osaka", title: "Energetic City", image: imageUrl("desctination-osaka") },
    { id: "seoul", destination: "Seoul", title: "Energetic City", image: imageUrl("desctination-seoul") },
    { id: "bangkok", destination: "Bangkok", title: "Energetic City", image: imageUrl("desctination-bangkok") },
  ];

  const demoStay = {
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23–28",
    price: "$289",
    rating: "4.91",
  };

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

  return (
    <main className="page-Home">
      <header className="page-Home__header" data-section="header">
        <div className="page-Home__header-content">
          <img src={imageUrl("icon-logo")} alt="Airbnb" className="page-Home__logo" />
          <div className="page-Home__header-right">
            <Link>Become a Host</Link>
            <IconButton
              variant="ghost"
              size="md"
              label="Choose language"
              icon={
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <circle cx="9" cy="9" r="7.25" stroke="currentColor" strokeWidth="1.5" />
                  <ellipse cx="9" cy="9" rx="3" ry="7.25" stroke="currentColor" strokeWidth="1.5" />
                  <line x1="1.75" y1="9" x2="16.25" y2="9" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              }
            />
            <IconButton
              variant="ghost"
              size="md"
              label="User menu"
              icon={
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" fill="currentColor" />
                  <path d="M4 20c0-4 4-7 8-7s8 3 8 7" fill="currentColor" />
                </svg>
              }
            />
          </div>
        </div>
      </header>

      <section className="page-Home__section page-Home__hero" data-section="hero">
        <Tabs
          key="hero-tabs"
          items={[
            { id: "all", label: "All", icon: <img src={imageUrl("icon-all")} alt="" />, content: null },
            { id: "homes", label: "Homes", icon: <img src={imageUrl("icon-home")} alt="" />, content: null },
            { id: "hotels", label: "Hotels", icon: <img src={imageUrl("icon-hotels")} alt="" />, content: null },
            { id: "experience", label: "Experience", icon: <img src={imageUrl("icon-experiences")} alt="" />, content: null },
            { id: "services", label: "Services", icon: <img src={imageUrl("icon-services")} alt="" />, content: null },
          ]}
          defaultTab="all"
        />
        <h1 className="page-Home__hero-title">
          Start Your Trip with <span className="page-Home__hero-title--primary">Airbnb</span>
        </h1>
        <div className="page-Home__search-wrapper">
          <SearchBar
            key="hero-search"
            whereLabel="Where"
            wherePlaceholder="Search destinations"
            datesLabel="Check-in & out"
            datesPlaceholder="Add dates"
            guestsLabel="How many guest"
            guestsPlaceholder="Add guests"
          />
        </div>
      </section>

      <section className="page-Home__section page-Home__destinations" data-section="destinations">
        <Text key="dest-title" variant="title" as="h2">
          Destinations for you
        </Text>
        <div className="page-Home__destinations-grid">
          {destinations.map((dest) => (
            <DestinationCard
              key={dest.id}
              destination={dest.destination}
              title={dest.title}
              image={dest.image ? <img src={dest.image} alt={dest.destination} /> : undefined}
              linkText="Checks more"
            />
          ))}
        </div>
      </section>

      <section className="page-Home__section page-Home__seoul" data-section="seoul">
        <Text key="seoul-title" variant="title" as="h2">
          Popular Seoul neighborhoods
        </Text>
        <div className="page-Home__tags">
          <Tag key="seoul-tags" tone="neutral" selectable selected>Hotels</Tag>
          <Tag key="seoul-tag-motel" tone="neutral" selectable>Motel</Tag>
          <Tag key="seoul-tag-guesthouse" tone="neutral" selectable>Guesthouse</Tag>
          <Tag key="seoul-tag-resort" tone="neutral" selectable>Resort</Tag>
        </div>
        <div className="page-Home__cards-grid">
          <ListingCard
            key="seoul-1"
            image={<img src={imageUrl("seoul-1")} alt="Seoul property 1" />}
            title="Entire villa in Seoul, South Korea"
            subtitle="Wohoo"
            dates={demoStay.dates}
            price={demoStay.price}
            rating={demoStay.rating}
            onClick={() => { window.location.href = "/listing"; }}
          />
          {[2, 3, 4].map((i) => (
            <ListingCard
              key={`seoul-${i}`}
              image={<img src={imageUrl(`seoul-${i}`)} alt={`Seoul property ${i}`} />}
              title="Home in Seoul"
              subtitle="Wohoo"
              dates={demoStay.dates}
              price={demoStay.price}
              rating={demoStay.rating}
              onClick={() => { window.location.href = "/listing"; }}
            />
          ))}
        </div>
      </section>

      <section className="page-Home__section page-Home__kl" data-section="kl">
        <Text key="kl-title" variant="title" as="h2">
          Popular Kuala Lumpur neighborhoods
        </Text>
        <div className="page-Home__tags">
          <Tag key="kl-tags" tone="neutral" selectable selected>Hotels</Tag>
          <Tag key="kl-tag-motel" tone="neutral" selectable>Motel</Tag>
          <Tag key="kl-tag-guesthouse" tone="neutral" selectable>Guesthouse</Tag>
          <Tag key="kl-tag-resort" tone="neutral" selectable>Resort</Tag>
        </div>
        <div className="page-Home__cards-grid">
          {[1, 2, 3, 4].map((i) => (
            <ListingCard
              key={`kl-${i}`}
              image={<img src={imageUrl(`kul-${i}`)} alt={`Kuala Lumpur property ${i}`} />}
              title="Apartment in Kuala Lumpur"
              subtitle="2 queen bed"
              dates={demoStay.dates}
              price={demoStay.price}
              rating={demoStay.rating}
              onClick={() => { window.location.href = "/listing"; }}
            />
          ))}
        </div>
      </section>

      <section className="page-Home__section page-Home__fukuoka" data-section="fukuoka">
        <Text key="fukuoka-title" variant="title" as="h2">
          Popular Fukuoka neighborhoods
        </Text>
        <div className="page-Home__tags">
          <Tag key="fukuoka-tags" tone="neutral" selectable selected>Hotels</Tag>
          <Tag key="fukuoka-tag-motel" tone="neutral" selectable>Motel</Tag>
          <Tag key="fukuoka-tag-guesthouse" tone="neutral" selectable>Guesthouse</Tag>
          <Tag key="fukuoka-tag-resort" tone="neutral" selectable>Resort</Tag>
        </div>
        <div className="page-Home__cards-grid">
          {[1, 2, 3, 4].map((i) => (
            <ListingCard
              key={`fukuoka-${i}`}
              image={<img src={imageUrl(`fukuoka-${i}`)} alt={`Fukuoka property ${i}`} />}
              title="Apartment in Fukuoka"
              subtitle="Big rooms"
              dates={demoStay.dates}
              price={demoStay.price}
              rating={demoStay.rating}
              onClick={() => { window.location.href = "/listing"; }}
            />
          ))}
        </div>
      </section>

      <section className="page-Home__section page-Home__inspiration" data-section="inspiration">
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
        <div className="page-Home__inspiration-links">
          {inspirationPlaces.map((item) => (
            <Link key={item.place}>
              <span className="page-Home__inspiration-place">{item.place}</span>
              <span className="page-Home__inspiration-type">{item.type}</span>
            </Link>
          ))}
          <Link className="page-Home__inspiration-btn">
            Show more
            <svg width="11" height="7" viewBox="0 0 11 7" fill="none" aria-hidden="true">
              <path d="M9.70703 0.707031L5.46953 4.94453C5.39943 5.01324 5.30519 5.05173 5.20703 5.05173C5.10887 5.05173 5.01463 5.01324 4.94453 4.94453L0.707031 0.707031" strokeWidth="2" stroke="#222222"/>
            </svg>
          </Link>
        </div>
      </section>

      <footer className="page-Home__section page-Home__footer" data-section="footer">
        <div className="page-Home__footer-columns">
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
        <div className="page-Home__footer-bottom">
          <Text>© 2026 Airbnb, Inc.</Text>
          <div className="page-Home__footer-bottom-links">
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
