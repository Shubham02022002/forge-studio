"use client";

import { Sun } from "lucide-react";
import { cn } from "@/lib/cn";

function FilledMoon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10v-.038a1 1 0 0 0-1.846-.53 5.5 5.5 0 1 1-7.586-7.586A1 1 0 0 0 12.038 2z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const wasDark = root.classList.contains("dark");
    root.classList.toggle("dark", !wasDark);
    try {
      localStorage.setItem("forge-theme", wasDark ? "light" : "dark");
    } catch {
      return;
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      title="Toggle theme"
      aria-label="Toggle theme"
      className={cn(
        "grid size-8 place-items-center rounded-md text-muted transition-colors",
        "hover:bg-elevated hover:text-ink",
        className,
      )}
    >
      <Sun className="block size-4 dark:hidden" strokeWidth={1.9} />
      <FilledMoon className="hidden size-4 dark:block" />
    </button>
  );
}
