import type { ReactNode } from "react";

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={className ? `dh-badge ${className}` : "dh-badge"}>{children}</span>
  );
}
