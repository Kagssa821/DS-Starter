import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "link";
export type ButtonSize = "l" | "m" | "s";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Type — Primary, Secondary, Tertiary, or Link */
  variant?: ButtonVariant;
  /** Figma: Size */
  size?: ButtonSize;
  /** Figma: Full-width — stretches to container width */
  fullWidth?: boolean;
  /** Figma: Loading — shows spinner and disables interaction */
  loading?: boolean;
  /** Figma: Has icon */
  hasIcon?: boolean;
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "m",
    fullWidth = false,
    loading = false,
    hasIcon = false,
    className,
    children,
    type = "button",
    disabled,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    fullWidth && "ds-button--full",
    loading && "ds-button--loading",
    hasIcon && "ds-button--hasicon",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      data-testid="ds-button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="ds-button__spinner" aria-hidden="true" /> : null}
      {children}
    </button>
  );
});
