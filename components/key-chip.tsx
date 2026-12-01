import type { ReactNode } from "react";

export function KeyChip({ children }: { children: ReactNode }) {
  return <kbd className="dh-key">{children}</kbd>;
}
