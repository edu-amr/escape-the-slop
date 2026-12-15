import type { ReactNode } from "react";

export function KeyChip({ children }: { children: ReactNode }) {
  return <kbd className="g-key">{children}</kbd>;
}
