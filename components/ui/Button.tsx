import { type ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "terracotta";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-base",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-emerald text-white hover:bg-brand-forest shadow-sm shadow-brand-emerald/20",
  secondary:
    "bg-white text-brand-forest border border-foreground/10 hover:border-brand-emerald hover:text-brand-emerald",
  outline:
    "border-2 border-white text-white hover:bg-white hover:text-brand-forest",
  terracotta:
    "bg-brand-terracotta text-white hover:brightness-110 shadow-sm shadow-brand-terracotta/20",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  href,
  ...props
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 cursor-pointer ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
