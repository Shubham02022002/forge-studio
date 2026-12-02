import Link from "next/link";
import {
  AudioLines,
  Circle,
  Diamond,
  GitBranch,
  Hexagon,
  MessageCircleQuestion,
  Palette,
  Square,
  Triangle,
} from "lucide-react";
import { ForgeLogo } from "@/components/ui/forge-mark";
import { buttonClass } from "@/components/ui/button";
import { BeamBadge } from "@/components/ui/beam-badge";
import { HeroPrompt } from "@/components/hero-prompt";
import { PrismBackground } from "@/components/ui/prism-background";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const features = [
  {
    icon: AudioLines,
    title: "Built for voice",
    body: "Hold space and talk. Whisper transcribes, then Forge rewrites the rambling into a precise build spec.",
  },
  {
    icon: MessageCircleQuestion,
    title: "It asks first",
    body: "Vague prompts get questions, not guesses. Forge keeps asking until the spec is complete.",
  },
  {
    icon: Palette,
    title: "No AI slop",
    body: "Every generation runs against an enforced design system, so the output looks shipped, not generated.",
  },
  {
    icon: GitBranch,
    title: "Your code, your repo",
    body: "Push the whole codebase to your own GitHub with real commit history. No lock-in, no export tax.",
  },
];

const trustedBy = [
  { name: "Northwind", Icon: Hexagon },
  { name: "Halcyon", Icon: Circle },
  { name: "Meridian", Icon: Triangle },
  { name: "Fieldstone", Icon: Square },
  { name: "Lumen", Icon: Diamond },
];

export default function Home() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <PrismBackground lightScrim={false} />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-forge/[0.05] blur-[120px]" />

      <header className="relative z-10 flex h-16 items-center justify-between px-6 lg:px-10">
        <ForgeLogo />
        <nav className="hidden items-center gap-7 text-[13px] text-muted md:flex">
          <Link href="/workspace" className="transition-colors hover:text-ink">
            Workspace
          </Link>
          <Link href="/docs" className="transition-colors hover:text-ink">
            Docs
          </Link>
          <Link href="/projects" className="transition-colors hover:text-ink">
            Projects
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/signin" className={buttonClass("secondary", "sm")}>
            Sign in
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center px-6 pb-24 pt-10 lg:pt-12">
        <div className="animate-rise flex w-full max-w-3xl flex-col items-center text-center">
          <BeamBadge>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] text-white/85 ring-1 ring-white/15 backdrop-blur">
              We&apos;ve raised $10M in our Series A round
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                className="size-3.5 text-forge"
                aria-hidden
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 15a30.6 30.6 0 0 1 5.49-5.817.8.8 0 0 1 1.02 0A30.6 30.6 0 0 1 18 15"
                />
              </svg>
            </span>
          </BeamBadge>

          <h1 className="font-heading text-balance-tight mt-6 text-[44px] font-semibold leading-[1.05] text-white sm:text-[60px]">
            Describe it.
            <br />
            Forge builds it.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-white/80">
            Turn a spoken idea into a shipped full-stack app. Forge asks the
            questions that matter, writes the code, runs it in a live sandbox,
            and pushes it to your own GitHub.
          </p>
        </div>

        <HeroPrompt />

        <div
          className="animate-rise mt-24 flex w-full max-w-3xl flex-col items-center gap-4 border-t border-line/70 pt-7 sm:flex-row sm:justify-between"
          style={{ animationDelay: "220ms" }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-faint">
            Trusted by teams shipping with Forge
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:justify-end">
            {trustedBy.map(({ name, Icon }) => (
              <li key={name} className="flex items-center gap-1.5 text-muted/80">
                <Icon
                  className="size-3.5 text-faint"
                  strokeWidth={2}
                  aria-hidden
                />
                <span className="font-heading text-[13px] font-medium tracking-tight">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="animate-rise mt-20 grid w-full max-w-4xl gap-x-10 gap-y-9 text-left sm:grid-cols-2"
          style={{ animationDelay: "200ms" }}
        >
          {features.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex gap-3.5">
              <div className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-md border border-line bg-panel">
                <Icon className="size-4 text-muted" strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="text-[13px] font-medium text-ink">{title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-faint">
                  {body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="relative z-10 border-t border-line px-6 py-6 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-3 text-[12px] text-faint sm:flex-row">
          <ForgeLogo />
          <span>Built with Next.js, Express, Prisma and WebContainers.</span>
        </div>
      </footer>
    </div>
  );
}
