import type { ReactNode } from "react";

type Level = 1 | 2 | 3 | 4;

const sizes: Record<Level, string> = {
  1: "text-h1-mobile md:text-h1 text-nuho-black",
  2: "text-h2-mobile md:text-h2 text-nuho-black",
  3: "text-h3-mobile md:text-h3 text-nuho-black",
  4: "text-h4-mobile md:text-h4 text-nuho-black",
};

type Props = {
  children: ReactNode;
  level?: Level;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4";
  id?: string;
};

export function Heading({
  children,
  level = 2,
  className = "",
  as,
  id,
}: Props) {
  const Tag = as ?? (`h${level}` as "h1" | "h2" | "h3" | "h4");
  return (
    <Tag id={id} className={`${sizes[level]} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
