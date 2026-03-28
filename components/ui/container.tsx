import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className = "" }: Props) {
  return (
    <div
      className={`mx-auto w-full max-w-page px-4 lg:px-10 ${className}`.trim()}
    >
      {children}
    </div>
  );
}
