"use client";

import type { ReactNode } from "react";
import { BorderBeam } from "border-beam";

/**
 * Wraps a badge in the animated border beam. border-beam uses hooks, so this
 * has to sit behind a client boundary when used from the server component page.
 */
export function BeamBadge({ children }: { children: ReactNode }) {
  return (
    <BorderBeam
      size="sm"
      colorVariant="sunset"
      theme="dark"
      borderRadius={999}
      duration={3.2}
      strength={0.9}
      className="inline-flex shrink-0"
    >
      {children}
    </BorderBeam>
  );
}
