"use client";

import { DitherButton } from "@/components/dither-button";
import { KeyChip } from "@/components/key-chip";

export function SearchTrigger({ label }: { label: string }) {
  return (
    <DitherButton
      quiet
      arrow={false}
      aria-keyshortcuts="Meta+K Control+K"
      onClick={() => window.dispatchEvent(new Event("hub:search"))}
    >
      {label}
      <KeyChip>⌘K</KeyChip>
    </DitherButton>
  );
}
