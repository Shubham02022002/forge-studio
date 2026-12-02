import { cn } from "@/lib/cn";

/**
 * The shared prism backdrop used by the marketing and auth surfaces.
 * Theme-aware scrims keep copy readable over the image's light corners
 * (dark mode) and dark core (light mode).
 */
export function PrismBackground({
  className,
  lightScrim = true,
}: {
  className?: string;
  /** Light-mode wash over the prism core, for dark copy on top. */
  lightScrim?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 h-dvh overflow-hidden",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[url('/prism-bg.svg')] bg-cover bg-top bg-no-repeat" />
      {lightScrim && (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_55%_at_50%_36%,var(--c-canvas),transparent_72%)] opacity-85 dark:hidden" />
      )}
      <div className="absolute inset-x-0 top-0 hidden h-28 bg-gradient-to-b from-canvas via-canvas/70 to-transparent dark:block" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-canvas via-canvas/55 to-transparent" />
    </div>
  );
}
