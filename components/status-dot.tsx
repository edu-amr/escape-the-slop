import type { ReactNode } from "react";

export function StatusDot({
  state = "live",
  children,
  className,
}: {
  state?: "live" | "wait" | "down" | "off";
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={className ? `dh-status ${className}` : "dh-status"}
      data-state={state}
    >
      {children}
    </span>
  );
}
