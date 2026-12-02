"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { VoiceBeam, useMicrophone } from "voice-glow";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";

function MicIcon({ className }: { className?: string }) {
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
        d="M12 2a5 5 0 0 0-5 5v5a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5Z"
        fill="currentColor"
      />
      <path
        d="M5 12a1 1 0 1 0-2 0 9 9 0 0 0 8 8.945V22a1 1 0 1 0 2 0v-1.055A9 9 0 0 0 21 12a1 1 0 1 0-2 0 7 7 0 1 1-14 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

const subscribe = () => () => {};

export function HeroPrompt() {
  const [value, setValue] = useState("");
  const router = useRouter();
  const mic = useMicrophone();
  // Microphone support can only be known on the client; render the neutral
  // status on the server, then settle to the real state after hydration.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const listening = mic.state === "live";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const prompt = value.trim();
    router.push(
      prompt ? `/workspace?draft=${encodeURIComponent(prompt)}` : "/workspace",
    );
  }

  function toggleMic() {
    if (listening) mic.stop();
    else void mic.start();
  }

  const status = !mounted
    ? "Tap the mic to talk, or type"
    : mic.error
      ? "Microphone blocked — type your idea instead."
      : mic.state === "unsupported"
        ? "Voice input isn't available in this browser — type instead."
        : mic.state === "requesting"
          ? "Requesting microphone…"
          : listening
            ? "Listening… speak your idea."
            : "Tap the mic to talk, or type";

  return (
    <form
      onSubmit={handleSubmit}
      className="animate-rise mt-12 w-full max-w-3xl"
      style={{ animationDelay: "160ms" }}
    >
      <VoiceBeam
        stream={mic.stream}
        colorVariant="sunset"
        theme="auto"
        scale={1.25}
        reach={1.5}
        spread={1.15}
        strength={1}
        bandStrength={1.8}
        idle={0.45}
        className="w-full"
      >
        <div className="flex w-full items-center gap-2 rounded-2xl bg-panel px-4 py-4 shadow-sm shadow-black/10 ring-1 ring-black/10 backdrop-blur dark:bg-panel/80 dark:ring-white/10 sm:px-5 sm:py-5">
          <button
            type="button"
            onClick={toggleMic}
            title={listening ? "Stop listening" : "Start voice input"}
            aria-label={listening ? "Stop listening" : "Start voice input"}
            aria-pressed={listening}
            className={cn(
              "grid size-11 shrink-0 place-items-center rounded-full transition-colors",
              listening
                ? "bg-forge text-canvas shadow-glow"
                : "bg-elevated text-ink ring-1 ring-line-strong hover:bg-raised",
            )}
          >
            <MicIcon className="size-[18px]" />
          </button>

          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Describe the app you want to build…"
            aria-label="Describe the app you want to build"
            className="hero-prompt-input min-w-0 flex-1 bg-transparent py-3 text-[16px] text-ink outline-none placeholder:text-faint"
          />

          <button
            type="submit"
            className={buttonClass("primary", "xl")}
          >
            Start building
            <ArrowRight className="size-4" strokeWidth={2.25} aria-hidden />
          </button>
        </div>
      </VoiceBeam>

      <p className="mt-3 text-center text-[12px] text-faint">
        {status}
        {" · "}
        <Link
          href="/docs"
          className="underline underline-offset-2 transition-colors hover:text-ink"
        >
          See how it works
        </Link>
      </p>
    </form>
  );
}
