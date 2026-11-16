import Link from "next/link";
import { type ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#F5F7FA] text-[#080B12] border border-transparent hover:bg-[#60A5FA] hover:text-[#080B12] hover:shadow-[0_0_18px_rgba(96,165,250,0.35)] active:scale-[0.99]",
  secondary:
    "bg-transparent text-[#F5F7FA] border border-[#202938] hover:border-[#3B82F6] hover:text-[#60A5FA] hover:bg-[#3B82F6]/[0.08] active:scale-[0.99]",
  ghost:
    "bg-transparent text-[#F5F7FA] hover:text-[#60A5FA] underline underline-offset-4 decoration-[#202938] hover:decoration-[#60A5FA]",
};

const baseClasses =
  "inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wide transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-[#3B82F6] focus-visible:outline-offset-2";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  href,
  variant = "primary",
  type = "button",
  className = "",
  disabled,
  onClick,
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${classes} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  );
}
