"use client";

import { Button } from "@/components/button";
import { KeyChip } from "@/components/key-chip";

export function SearchTrigger({ label }: { label: string }) {
  return (
    <Button
      size="lg"
      aria-keyshortcuts="Meta+K Control+K"
      onClick={() => window.dispatchEvent(new Event("hub:search"))}
    >
      {label}
      <KeyChip>⌘K</KeyChip>
    </Button>
  );
}
