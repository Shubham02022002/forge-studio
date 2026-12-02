"use client";

import { Agentation } from "agentation";

/**
 * Dev-only visual feedback toolbar (https://agentation.com).
 * Click any UI element, leave a note, then copy the structured output
 * into the coding agent. Never rendered in production builds.
 */
export function AgentationWidget() {
  if (process.env.NODE_ENV !== "development") return null;
  return <Agentation appName="Forge Studio" />;
}
