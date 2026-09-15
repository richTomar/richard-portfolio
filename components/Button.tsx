import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-accent text-background hover:bg-accent/90 focus-visible:outline-accent",
  secondary:
    "border border-border bg-background-elevated text-foreground hover:border-accent/60 hover:text-accent",
  ghost: "text-foreground hover:text-accent",
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <a
      className={`touch-manipulation inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-150 active:scale-[0.98] ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
