import { forwardRef, useState } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Tag.css";
import { useText } from "../../lib/i18n";

export type TagTone = "neutral" | "info" | "success" | "warning" | "danger";
export type TagSize = "sm" | "md";

export interface TagProps {
  /** Figma: Tone */
  tone?: TagTone;
  /** Figma: Size */
  size?: TagSize;
  /** Figma: Dismissible — adds a remove button. */
  dismissible?: boolean;
  /** Makes the tag clickable with selected state */
  selectable?: boolean;
  /** Whether the tag is currently selected */
  selected?: boolean;
  /** Called when the tag is clicked (for selectable tags) */
  onSelect?: (selected: boolean) => void;
  /** Figma: Icon */
  icon?: ReactNode;
  /** Called when the remove button is pressed. After it is called, the tag removes itself. */
  onDismiss?: () => void;
  /** Accessible name of the remove button (what screen readers announce). Defaults to "Remove <text>". */
  dismissLabel?: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Category or filter label. If it can be removed (dismissible), a × button follows the text.
 * Only the ×, not the whole tag, is a button, so pressing the tag and removing it never get mixed up.
 * If selectable is true, the whole tag becomes a toggle button.
 */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  { tone = "neutral", size = "md", dismissible = false, selectable = false, selected = false, onSelect, icon, onDismiss, dismissLabel, className, children, ...rest },
  ref,
) {
  const t = useText();
  const [gone, setGone] = useState(false);
  const [internalSelected, setInternalSelected] = useState(selected);
  const isCurrentlySelected = selectable ? internalSelected : selected;
  if (gone) return null;

  const classes = [
    "ds-tag",
    `ds-tag--${tone}`,
    `ds-tag--${size}`,
    dismissible && "ds-tag--dismissible",
    selectable && "ds-tag--selectable",
    isCurrentlySelected && "ds-tag--selected",
    className,
  ]
    .filter(Boolean)
    .join(" ");
  const name = dismissLabel ?? t.remove(typeof children === "string" ? children : t.tag);

  const handleClick = () => {
    if (selectable) {
      const next = !internalSelected;
      setInternalSelected(next);
      onSelect?.(next);
    }
  };

  return (
    <span
      ref={ref}
      className={classes}
      data-testid="ds-tag"
      role={selectable ? "button" : undefined}
      aria-pressed={selectable ? isCurrentlySelected : undefined}
      tabIndex={selectable ? 0 : undefined}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (selectable && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          handleClick();
        }
      }}
      {...rest}
    >
      {icon ? <span className="ds-tag__icon" aria-hidden>{icon}</span> : null}
      <span className="ds-tag__text">{children}</span>
      {dismissible ? (
        <button
          type="button"
          className="ds-tag__dismiss"
          aria-label={name}
          onClick={(e) => {
            e.stopPropagation();
            onDismiss?.();
            setGone(true);
          }}
        >
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden focusable="false">
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </svg>
        </button>
      ) : null}
    </span>
  );
});
