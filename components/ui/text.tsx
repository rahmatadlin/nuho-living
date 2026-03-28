import type { ReactNode } from "react";

type Variant = "body" | "muted" | "small" | "light";

const variants: Record<Variant, string> = {
  body: "text-body text-nuho-ink",
  muted: "text-body text-nuho-muted",
  small: "text-sm leading-relaxed text-nuho-muted",
  light: "text-body font-light text-nuho-muted",
};

type Props = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  as?: "p" | "span" | "div";
  id?: string;
};

export function Text({
  children,
  variant = "body",
  className = "",
  as: Tag = "p",
  id,
}: Props) {
  return (
    <Tag id={id} className={`${variants[variant]} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
