import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./PhotoGallery.css";

export interface PhotoGalleryProps extends HTMLAttributes<HTMLDivElement> {
  /** Image sources — up to 5 displayed in 1+4 grid layout */
  images?: string[];
  /** Called when "Show all" button is clicked */
  onShowAll?: () => void;
}

export const PhotoGallery = forwardRef<HTMLDivElement, PhotoGalleryProps>(
  function PhotoGallery({ images = [], onShowAll, className, ...rest }, ref) {
    const classes = ["ds-photo-gallery", className].filter(Boolean).join(" ");

    return (
      <div ref={ref} className={classes} data-testid="ds-photo-gallery" role="group" aria-label="Photo gallery" {...rest}>
        {/* Large image — left half */}
        <div className="ds-photo-gallery__large">
          {images[0] ? <img src={images[0]} alt="" /> : null}
        </div>

        {/* Right top-left */}
        <div className="ds-photo-gallery__small">
          {images[1] ? <img src={images[1]} alt="" /> : null}
        </div>

        {/* Right top-right */}
        <div className="ds-photo-gallery__small">
          {images[2] ? <img src={images[2]} alt="" /> : null}
        </div>

        {/* Right bottom-left */}
        <div className="ds-photo-gallery__small">
          {images[3] ? <img src={images[3]} alt="" /> : null}
        </div>

        {/* Right bottom-right — "Show all" button anchored here */}
        <div className="ds-photo-gallery__small ds-photo-gallery__small--show-all">
          {images[4] ? <img src={images[4]} alt="" /> : null}
          <button
            type="button"
            className="ds-photo-gallery__show-all"
            onClick={onShowAll}
            aria-label="Show all photos"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3.375 12.75C3.773 12.75 4.154 12.908 4.435 13.189C4.716 13.47 4.875 13.851 4.875 14.25C4.875 14.649 4.716 15.03 4.435 15.311C4.154 15.592 3.773 15.75 3.375 15.75C2.977 15.75 2.596 15.592 2.315 15.311C2.034 15.03 1.875 14.649 1.875 14.25C1.875 13.851 2.034 13.47 2.315 13.189C2.596 12.908 2.977 12.75 3.375 12.75ZM8.625 12.75C9.023 12.75 9.404 12.908 9.685 13.189C9.966 13.47 10.125 13.851 10.125 14.25C10.125 14.649 9.966 15.03 9.685 15.311C9.404 15.592 9.023 15.75 8.625 15.75C8.227 15.75 7.846 15.592 7.565 15.311C7.284 15.03 7.125 14.649 7.125 14.25C7.125 13.851 7.284 13.47 7.565 13.189C7.846 12.908 8.227 12.75 8.625 12.75ZM13.875 12.75C14.273 12.75 14.654 12.908 14.935 13.189C15.216 13.47 15.375 13.851 15.375 14.25C15.375 14.649 15.216 15.03 14.935 15.311C14.654 15.592 14.273 15.75 13.875 15.75C13.477 15.75 13.096 15.592 12.815 15.311C12.534 15.03 12.375 14.649 12.375 14.25C12.375 13.851 12.534 13.47 12.815 13.189C13.096 12.908 13.477 12.75 13.875 12.75ZM3.375 7.5C3.773 7.5 4.154 7.658 4.435 7.939C4.716 8.22 4.875 8.601 4.875 9C4.875 9.399 4.716 9.78 4.435 10.061C4.154 10.342 3.773 10.5 3.375 10.5C2.977 10.5 2.596 10.342 2.315 10.061C2.034 9.78 1.875 9.399 1.875 9C1.875 8.601 2.034 8.22 2.315 7.939C2.596 7.658 2.977 7.5 3.375 7.5ZM8.625 7.5C9.023 7.5 9.404 7.658 9.685 7.939C9.966 8.22 10.125 8.601 10.125 9C10.125 9.399 9.966 9.78 9.685 10.061C9.404 10.342 9.023 10.5 8.625 10.5C8.227 10.5 7.846 10.342 7.565 10.061C7.284 9.78 7.125 9.399 7.125 9C7.125 8.601 7.284 8.22 7.565 7.939C7.846 7.658 8.227 7.5 8.625 7.5ZM13.875 7.5C14.273 7.5 14.654 7.658 14.935 7.939C15.216 8.22 15.375 8.601 15.375 9C15.375 9.399 15.216 9.78 14.935 10.061C14.654 10.342 14.273 10.5 13.875 10.5C13.477 10.5 13.096 10.342 12.815 10.061C12.534 9.78 12.375 9.399 12.375 9C12.375 8.601 12.534 8.22 12.815 7.939C13.096 7.658 13.477 7.5 13.875 7.5ZM3.375 2.25C3.773 2.25 4.154 2.408 4.435 2.689C4.716 2.97 4.875 3.351 4.875 3.75C4.875 4.149 4.716 4.53 4.435 4.811C4.154 5.092 3.773 5.25 3.375 5.25C2.977 5.25 2.596 5.092 2.315 4.811C2.034 4.53 1.875 4.149 1.875 3.75C1.875 3.351 2.034 2.97 2.315 2.689C2.596 2.408 2.977 2.25 3.375 2.25ZM8.625 2.25C9.023 2.25 9.404 2.408 9.685 2.689C9.966 2.97 10.125 3.351 10.125 3.75C10.125 4.149 9.966 4.53 9.685 4.811C9.404 5.092 9.023 5.25 8.625 5.25C8.227 5.25 7.846 5.092 7.565 4.811C7.284 4.53 7.125 4.149 7.125 3.75C7.125 3.351 7.284 2.97 7.565 2.689C7.846 2.408 8.227 2.25 8.625 2.25ZM13.875 2.25C14.273 2.25 14.654 2.408 14.935 2.689C15.216 2.97 15.375 3.351 15.375 3.75C15.375 4.149 15.216 4.53 14.935 4.811C14.654 5.092 14.273 5.25 13.875 5.25C13.477 5.25 13.096 5.092 12.815 4.811C12.534 4.53 12.375 4.149 12.375 3.75C12.375 3.351 12.534 2.97 12.815 2.689C13.096 2.408 13.477 2.25 13.875 2.25Z"
                fill="currentColor"
                fillRule="evenodd"
                clipRule="evenodd"
              />
            </svg>
            <span>Show all</span>
          </button>
        </div>
      </div>
    );
  },
);
