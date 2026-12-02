"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, Loader2 } from "lucide-react";
import { Button, buttonClass } from "@/components/ui/button";
import { GithubMark } from "@/components/ui/github-mark";
import { signIn, signUp } from "@/lib/api";
import { githubNotice, githubSignInHref } from "@/lib/github";

const field =
  "auth-field h-11 w-full rounded-lg border border-line-strong bg-canvas/70 px-3.5 text-[14px] text-ink transition-colors placeholder:text-faint focus:border-forge-line focus:ring-4 focus:ring-forge-soft";

interface AuthFormProps {
  mode: "signin" | "signup";
  next?: string | null;
  errorCode?: string | null;
}

export function AuthForm({
  mode,
  next = null,
  errorCode = null,
}: AuthFormProps) {
  const router = useRouter();
  const isSignup = mode === "signup";
  const dest = next ?? "/workspace";
  const notice = githubNotice(errorCode);

  const switchHref = isSignup ? "/signin" : "/signup";
  const switchTo = next
    ? `${switchHref}?next=${encodeURIComponent(next)}`
    : switchHref;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    try {
      if (isSignup) {
        await signUp({ email, password, name: name.trim() || undefined });
      } else {
        await signIn({ email, password });
      }

      router.replace(dest);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setPending(false);
    }
  }

  return (
    <div className="w-full max-w-[420px] rounded-2xl border border-line-strong bg-panel/80 p-6 shadow-panel backdrop-blur-xl sm:p-8">
      <h1 className="font-heading text-[26px] font-semibold tracking-[-0.02em] text-ink">
        {isSignup ? "Create your account" : "Welcome back"}
      </h1>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">
        {isSignup
          ? "Forge keeps your projects, blueprints and generated code in one place."
          : "Sign in to pick up where you left off."}
      </p>

      <div className="mt-7 flex flex-col gap-3">
        <a
          href={githubSignInHref(next)}
          className={buttonClass("secondary", "lg", "w-full")}
        >
          <GithubMark />
          Continue with GitHub
        </a>

        <div className="flex items-center gap-3 py-0.5">
          <span className="h-px flex-1 bg-line" />
          <span className="text-[11px] text-faint">or</span>
          <span className="h-px flex-1 bg-line" />
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3.5">
        {isSignup && (
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] text-muted">Name</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              placeholder="Ada Lovelace"
              className={field}
            />
          </label>
        )}

        <label className="flex flex-col gap-1.5">
          <span className="text-[12px] text-muted">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            placeholder="you@example.com"
            className={field}
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[12px] text-muted">Password</span>
          <input
            type="password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete={isSignup ? "new-password" : "current-password"}
            placeholder={isSignup ? "At least 8 characters" : "Your password"}
            className={field}
          />
        </label>

        {(error ?? notice) && (
          <div className="flex items-start gap-2 rounded-md border border-danger/30 bg-danger/10 px-3 py-2">
            <AlertTriangle
              className="mt-px size-3.5 shrink-0 text-danger"
              strokeWidth={2}
            />
            <p className="text-[12px] leading-relaxed text-danger">
              {error ?? notice}
            </p>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={pending}
          className="mt-1 w-full"
        >
          {pending && (
            <Loader2 className="size-3.5 animate-spin" strokeWidth={2.25} />
          )}
          {isSignup ? "Create account" : "Sign in"}
        </Button>
      </form>

      <p className="mt-5 text-[13px] text-faint">
        {isSignup ? "Already have an account? " : "New to Forge? "}
        <Link
          href={switchTo}
          className="text-forge transition-opacity hover:opacity-80"
        >
          {isSignup ? "Sign in" : "Create one"}
        </Link>
      </p>
    </div>
  );
}
