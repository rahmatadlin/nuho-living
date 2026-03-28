import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";

const base =
  "inline-flex items-center justify-center rounded-btn px-6 py-4 text-body font-normal transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-nuho-black";

const variants: Record<Variant, string> = {
  primary:
    "bg-nuho-brown text-white border border-nuho-brown hover:opacity-90",
  outline:
    "border border-nuho-black bg-transparent text-nuho-black hover:bg-nuho-black hover:text-white",
  ghost:
    "px-0 py-0 border-0 text-nuho-black underline-offset-4 hover:underline",
};

type Props = {
  children: ReactNode;
  href: string;
  variant?: Variant;
  className?: string;
};

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: Props) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
