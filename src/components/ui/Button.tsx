"use client";

import * as React from "react";
import { Button as KitButton, type ButtonProps as KitButtonProps } from "@/components/site/Button";

/**
 * Legacy API kept for existing callers (waitlist form, dialogs). Maps the old
 * variants onto the retro kit: primary/primary-inverse → green, secondary →
 * grey menu button, tertiary → text link, danger → grey.
 */
export type ButtonVariant = "primary" | "primary-inverse" | "secondary" | "tertiary" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends Omit<KitButtonProps, "variant" | "size"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT: Record<ButtonVariant, KitButtonProps["variant"]> = {
  primary: "primary",
  "primary-inverse": "primary",
  secondary: "secondary",
  tertiary: "ghost",
  danger: "secondary",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", ...props },
  ref
) {
  return <KitButton ref={ref} variant={VARIANT[variant]} size={size === "sm" ? "sm" : "md"} {...props} />;
});
