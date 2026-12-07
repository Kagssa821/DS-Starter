import { type ReactNode, useId, useState } from "react";
import { IconButton } from "@/components/IconButton";
import "./Navigation.css";

export interface NavigationProps {
  /** "Main Navigation" = full header bar; "Expanded Stays Navigation" = search bar pill */
  type?: "Main Navigation" | "Expanded Stays Navigation";
  /** Logo element (e.g. <img src="..." alt="Airbnb" />) */
  logo?: ReactNode;
  className?: string;
  onSearchClick?: (where: string, dates: string, guests: string) => void;
  onGlobeClick?: () => void;
  onMenuClick?: () => void;
}

const SearchIconSVG = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <circle cx="16" cy="16" r="16" fill="var(--color-primary)" />
    <circle cx="15" cy="15" r="4" stroke="white" strokeWidth="2" />
    <line x1="21.2929" y1="21.7071" x2="17.0503" y2="17.4645" stroke="white" strokeWidth="2" />
  </svg>
);

const SearchButtonSVG = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <circle cx="24" cy="24" r="24" fill="var(--color-primary)" />
    <circle cx="22.5" cy="22.5" r="5.98611" stroke="white" strokeWidth="2.97222" />
    <line x1="31.9492" y1="32.5508" x2="25.5852" y2="26.1869" stroke="white" strokeWidth="2.97222" />
  </svg>
);

const GlobeIconSVG = () => (
  <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <circle cx="9" cy="9" r="7.25" stroke="currentColor" strokeWidth="1.5" />
    <ellipse cx="9" cy="9" rx="3" ry="7.25" stroke="currentColor" strokeWidth="1.5" />
    <line x1="1.75" y1="9" x2="16.25" y2="9" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

const MenuIconSVG = () => {
  const maskId = useId();
  return (
    <svg width="34" height="36" viewBox="0 0 34 36" fill="none" aria-hidden="true">
      <circle cx="17" cy="19" r="15" fill="var(--color-neutral-07)" />
      <circle cx="28" cy="6" r="5.5" fill="var(--color-primary)" />
      <mask id={`menu-mask-${maskId}`} style={{ maskType: "alpha" }} maskUnits="userSpaceOnUse" x="4" y="6" width="26" height="26">
        <circle cx="17" cy="19" r="12.1875" fill="#737373" />
      </mask>
      <g mask={`url(#menu-mask-${maskId})`}>
        <circle cx="17" cy="17.125" r="6.5625" fill="white" />
        <circle cx="17" cy="33.0625" r="11.25" fill="white" />
      </g>
    </svg>
  );
};

export function Navigation({
  type = "Main Navigation",
  logo,
  className,
  onSearchClick,
  onGlobeClick,
  onMenuClick,
}: NavigationProps) {
  const isMain = type === "Main Navigation";
  const [whereValue, setWhereValue] = useState("");
  const [datesValue, setDatesValue] = useState("");
  const [guestsValue, setGuestsValue] = useState("");

  const handleSearchClick = () => {
    onSearchClick?.(whereValue, datesValue, guestsValue);
  };

  return (
    <nav
      className={`ds-navigation ${isMain ? "ds-navigation--main" : "ds-navigation--expanded"} ${className ?? ""}`.trim()}
      data-testid="ds-navigation"
    >
      {isMain ? (
        <>
          <div className="ds-navigation__logo">{logo}</div>

          <div className="ds-navigation__search-pill">
            <div className="ds-navigation__search-fields">
              <input
                type="text"
                className="ds-navigation__field-input"
                placeholder="Anywhere"
                value={whereValue}
                onChange={(e) => setWhereValue(e.target.value)}
                aria-label="Where"
              />
              <span className="ds-navigation__separator" aria-hidden="true" />
              <input
                type="text"
                className="ds-navigation__field-input"
                placeholder="Any week"
                value={datesValue}
                onChange={(e) => setDatesValue(e.target.value)}
                aria-label="Dates"
              />
              <span className="ds-navigation__separator" aria-hidden="true" />
              <input
                type="text"
                className="ds-navigation__field-input ds-navigation__field-input--secondary"
                placeholder="Add guests"
                value={guestsValue}
                onChange={(e) => setGuestsValue(e.target.value)}
                aria-label="Guests"
              />
            </div>
            <button
              type="button"
              className="ds-navigation__search-icon-btn"
              aria-label="Search"
              data-testid="ds-iconbutton"
              onClick={handleSearchClick}
            >
              <SearchIconSVG />
            </button>
          </div>

          <div className="ds-navigation__user-area">
            <span className="ds-navigation__host-link">Become a Host</span>
            <div className="ds-navigation__globe-wrapper">
              <IconButton
                variant="ghost"
                size="md"
                label="Choose language"
                icon={<GlobeIconSVG />}
                onClick={onGlobeClick}
              />
            </div>
          <button
            type="button"
            className="ds-navigation__menu-btn"
            aria-label="Menu"
            data-testid="ds-iconbutton"
            onClick={onMenuClick}
          >
            <MenuIconSVG />
          </button>
          </div>
        </>
      ) : (
        <>
          <div className="ds-navigation__field">
            <span className="ds-navigation__field-label">Where</span>
            <span className="ds-navigation__field-placeholder">Search destinations</span>
          </div>
          <span className="ds-navigation__field-sep" aria-hidden="true" />
          <div className="ds-navigation__field">
            <span className="ds-navigation__field-label">Check-in</span>
            <span className="ds-navigation__field-placeholder">Add dates</span>
          </div>
          <span className="ds-navigation__field-sep" aria-hidden="true" />
          <div className="ds-navigation__field">
            <span className="ds-navigation__field-label">Check-out</span>
            <span className="ds-navigation__field-placeholder">Add dates</span>
          </div>
          <span className="ds-navigation__field-sep" aria-hidden="true" />
          <div className="ds-navigation__field">
            <span className="ds-navigation__field-label">Who</span>
            <span className="ds-navigation__field-placeholder">Add guests</span>
          </div>
          <button
            type="button"
            className="ds-navigation__search-btn"
            aria-label="Search"
            data-testid="ds-iconbutton"
            onClick={handleSearchClick}
          >
            <SearchButtonSVG />
          </button>
        </>
      )}
    </nav>
  );
}
