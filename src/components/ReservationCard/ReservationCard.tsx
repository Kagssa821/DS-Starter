import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import { Button } from "@/components/Button";
import "./ReservationCard.css";

export interface PriceLine {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface ReservationCardProps extends HTMLAttributes<HTMLDivElement> {
  oldPrice?: string;
  price?: string;
  rating?: string;
  reviewCount?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  onReserve?: () => void;
  priceLines?: PriceLine[];
  totalLabel?: string;
  totalValue?: string;
  noticeText?: string;
}

export const ReservationCard = forwardRef<HTMLDivElement, ReservationCardProps>(function ReservationCard(
  {
    oldPrice,
    price,
    rating,
    reviewCount,
    checkIn,
    checkOut,
    guests,
    onReserve,
    priceLines = [],
    totalLabel = "Total before taxes",
    totalValue,
    noticeText = "You won't be charged yet",
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-reservation-card", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-reservation-card" {...rest}>
      {/* Header: price + rating */}
      <div className="ds-reservation-card__header">
        <div className="ds-reservation-card__price-row">
          {oldPrice ? <span className="ds-reservation-card__old-price">{oldPrice}</span> : null}
          {price ? (
            <span className="ds-reservation-card__price">
              {price} <span className="ds-reservation-card__per-night">night</span>
            </span>
          ) : null}
        </div>
        {rating ? (
          <div className="ds-reservation-card__rating">
            <svg width="14" height="13" viewBox="0 0 14 13" fill="none" aria-hidden="true">
              <path
                d="M6.544.286a.5.5 0 01.904 0l1.72 3.644a.5.5 0 00.39.282l4.002.51a.5.5 0 01.274.861l-2.93 2.763a.5.5 0 00-.15.457l.75 3.959a.5.5 0 01-.732.531l-3.534-1.936a.5.5 0 00-.482 0l-3.534 1.936a.5.5 0 01-.732-.531l.75-3.959a.5.5 0 00-.15-.457L.156 5.583a.5.5 0 01.274-.861l4.002-.51a.5.5 0 00.39-.282L6.544.286z"
                fill="var(--color-text)"
              />
            </svg>
            <span>{rating}</span>
            {reviewCount ? <span className="ds-reservation-card__reviews">· {reviewCount} reviews</span> : null}
          </div>
        ) : null}
      </div>

      {/* Date / guest boxes */}
      <div className="ds-reservation-card__fields">
        <div className="ds-reservation-card__fields-top">
          <div className="ds-reservation-card__field">
            <span className="ds-reservation-card__field-label">CHECK-IN</span>
            <span className="ds-reservation-card__field-value">{checkIn}</span>
          </div>
          <div className="ds-reservation-card__field">
            <span className="ds-reservation-card__field-label">CHECKOUT</span>
            <span className="ds-reservation-card__field-value">{checkOut}</span>
          </div>
        </div>
        <div className="ds-reservation-card__field">
          <span className="ds-reservation-card__field-label">GUESTS</span>
          <span className="ds-reservation-card__field-value">{guests}</span>
        </div>
      </div>

      {/* Reserve button */}
      <div className="ds-reservation-card__reserve-wrap">
        <Button variant="primary" fullWidth onClick={onReserve}>
          Reserve
        </Button>
      </div>

      {/* Notice */}
      {noticeText ? <p className="ds-reservation-card__notice">{noticeText}</p> : null}

      {/* Price breakdown */}
      <div className="ds-reservation-card__breakdown">
        {priceLines.map((line, i) => (
          <div key={i} className="ds-reservation-card__breakdown-row">
            <span className={line.highlight ? "ds-reservation-card__breakdown-label--underline" : undefined}>
              {line.label}
            </span>
            <span className={line.highlight ? "ds-reservation-card__breakdown-value--highlight" : undefined}>
              {line.value}
            </span>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="ds-reservation-card__total">
        <span>{totalLabel}</span>
        <span>{totalValue}</span>
      </div>
    </div>
  );
});
