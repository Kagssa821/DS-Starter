import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./DestinationCard.css";

export interface DestinationCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Destination name, e.g. "Tokyo" */
  destination?: string;
  /** Cover image — ReactNode (e.g. <img>) or string src */
  image?: ReactNode;
  /** Card title, e.g. "Energetic City" */
  title?: string;
  /** Link text, e.g. "Checks more" */
  linkText?: string;
}

export const DestinationCard = forwardRef<HTMLDivElement, DestinationCardProps>(function DestinationCard(
  {
    destination,
    image,
    title,
    linkText = "Checks more",
    className,
    ...rest
  },
  ref,
) {
  const classes = ["ds-destination-card", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-destination-card" {...rest}>
      <div className="ds-destination-card__body">
        {destination ? <p className="ds-destination-card__label">{destination}</p> : null}
        <div className="ds-destination-card__row">
          <div className="ds-destination-card__image">{image}</div>
          <div className="ds-destination-card__text">
            {title ? <p className="ds-destination-card__title">{title}</p> : null}
            <p className="ds-destination-card__link">
              {linkText} <span aria-hidden="true">→</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
});
