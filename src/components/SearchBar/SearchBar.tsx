import { forwardRef, useState } from "react";
import type { HTMLAttributes } from "react";
import "./SearchBar.css";

export interface SearchBarProps extends HTMLAttributes<HTMLDivElement> {
  whereLabel?: string;
  wherePlaceholder?: string;
  datesLabel?: string;
  datesPlaceholder?: string;
  guestsLabel?: string;
  guestsPlaceholder?: string;
  onSearch?: (where: string, dates: string, guests: string) => void;
}

export const SearchBar = forwardRef<HTMLDivElement, SearchBarProps>(function SearchBar(
  {
    whereLabel = "Where",
    wherePlaceholder = "Search destinations",
    datesLabel = "Check-in & out",
    datesPlaceholder = "Add dates",
    guestsLabel = "How many guest",
    guestsPlaceholder = "Add guests",
    onSearch,
    className,
    ...rest
  },
  ref,
) {
  const [whereValue, setWhereValue] = useState("");
  const [datesValue, setDatesValue] = useState("");
  const [guestsValue, setGuestsValue] = useState("");

  const classes = ["ds-search-bar", className].filter(Boolean).join(" ");

  const handleSearchClick = () => {
    onSearch?.(whereValue, datesValue, guestsValue);
  };

  return (
    <div ref={ref} className={classes} data-testid="ds-search-bar" {...rest}>
      <div className="ds-search-bar__field ds-search-bar__field--where">
        <span className="ds-search-bar__label">{whereLabel}</span>
        <input
          type="text"
          className="ds-search-bar__input"
          placeholder={wherePlaceholder}
          value={whereValue}
          onChange={(e) => setWhereValue(e.target.value)}
          aria-label={whereLabel}
        />
      </div>

      <div className="ds-search-bar__separator" aria-hidden="true">
        <svg width="25" height="1" viewBox="0 0 25 1" fill="none">
          <line y1="0.5" x2="25" y2="0.5" stroke="var(--color-neutral-04)" />
        </svg>
      </div>

      <div className="ds-search-bar__field">
        <span className="ds-search-bar__label">{datesLabel}</span>
        <input
          type="text"
          className="ds-search-bar__input"
          placeholder={datesPlaceholder}
          value={datesValue}
          onChange={(e) => setDatesValue(e.target.value)}
          aria-label={datesLabel}
        />
      </div>

      <div className="ds-search-bar__separator" aria-hidden="true">
        <svg width="25" height="1" viewBox="0 0 25 1" fill="none">
          <line y1="0.5" x2="25" y2="0.5" stroke="var(--color-neutral-04)" />
        </svg>
      </div>

      <div className="ds-search-bar__field">
        <span className="ds-search-bar__label">{guestsLabel}</span>
        <input
          type="text"
          className="ds-search-bar__input"
          placeholder={guestsPlaceholder}
          value={guestsValue}
          onChange={(e) => setGuestsValue(e.target.value)}
          aria-label={guestsLabel}
        />
      </div>

      <button
        type="button"
        className="ds-search-bar__button"
        onClick={handleSearchClick}
        aria-label="Search"
      >
        <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="16" fill="#FF385C" />
          <circle cx="15" cy="15" r="4" strokeWidth="2" stroke="white" />
          <line x1="21.2929" y1="21.7071" x2="17.0503" y2="17.4645" strokeWidth="2" stroke="white" />
        </svg>
      </button>
    </div>
  );
});
