import { forwardRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "@/components/Button";
import "./ListingCard.css";

export interface ListingCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Cover image — ReactNode (e.g. <img>) or string src */
  image?: ReactNode;
  /** Location name, e.g. "Groveland, California" */
  title?: string;
  /** Subtitle, e.g. "Yosemite National Park" */
  subtitle?: string;
  /** Date range, e.g. "Oct 23 - 28" */
  dates?: string;
  /** Price per night, e.g. "$289" */
  price?: string;
  /** Star rating, e.g. "4.91" */
  rating?: string;
  /** Favorite/wishlist state */
  favorite?: boolean;
  /** Favorite toggle callback */
  onFavorite?: (favorited: boolean) => void;
  /** Click handler for card navigation */
  onClick?: () => void;
}

export const ListingCard = forwardRef<HTMLDivElement, ListingCardProps>(function ListingCard(
  {
    image,
    title,
    subtitle,
    dates,
    price,
    rating,
    favorite = false,
    onFavorite,
    className,
    ...rest
  },
  ref,
) {
  const [isFav, setIsFav] = useState(favorite);

  const classes = ["ds-listing-card", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-listing-card" {...rest}>
      <div className="ds-listing-card__image">
        {image}
        <div className="ds-listing-card__heart">
          <Button
            type="button"
            variant="link"
            aria-pressed={isFav}
            aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
            onClick={(e) => {
              e.stopPropagation();
              const next = !isFav;
              setIsFav(next);
              onFavorite?.(next);
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
                fill={isFav ? "var(--color-primary)" : "#222222"}
                fillOpacity={isFav ? 1 : 0.3}
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Button>
        </div>
        <div className="ds-listing-card__dots" aria-hidden="true">
          <span /><span /><span />
        </div>
      </div>

      <div className="ds-listing-card__info">
        <div className="ds-listing-card__text">
          {title ? <p className="ds-listing-card__title">{title}</p> : null}
          {subtitle ? <p className="ds-listing-card__subtitle">{subtitle}</p> : null}
          {dates ? <p className="ds-listing-card__subtitle">{dates}</p> : null}
        </div>

        <div className="ds-listing-card__meta">
          {price ? (
            <div className="ds-listing-card__price">
              <strong>{price}</strong>
              <span> night</span>
            </div>
          ) : null}

          {rating ? (
            <div className="ds-listing-card__rating">
              <svg width="16" height="16" viewBox="0 0 14 13" aria-hidden="true">
                <path
                  d="M6.544.286a.5.5 0 01.904 0l1.72 3.644a.5.5 0 00.39.282l4.002.51a.5.5 0 01.274.861l-2.93 2.763a.5.5 0 00-.15.457l.75 3.959a.5.5 0 01-.732.531l-3.534-1.936a.5.5 0 00-.482 0l-3.534 1.936a.5.5 0 01-.732-.531l.75-3.959a.5.5 0 00-.15-.457L.156 5.583a.5.5 0 01.274-.861l4.002-.51a.5.5 0 00.39-.282L6.544.286z"
                  fill="var(--color-text)"
                />
              </svg>
              <span>{rating}</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
});
