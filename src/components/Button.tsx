import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "outline" | "solid" | "icon";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children?: ReactNode;
  "aria-label"?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-display font-medium transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-leaf-light disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  outline:
    "px-6 py-3 rounded-full border border-cream/70 text-cream hover:bg-cream hover:text-forest-950 active:scale-[0.97]",
  solid:
    "px-6 py-3 rounded-full bg-cream text-forest-950 hover:bg-leaf-light active:scale-[0.97]",
  icon:
    "h-11 w-11 rounded-full border border-cream/70 text-cream hover:bg-cream hover:text-forest-950 active:scale-[0.95]",
};

export default function Button({
  variant = "outline",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
