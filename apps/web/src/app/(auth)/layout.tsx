import Link from "next/link";
import { redirect } from "next/navigation";
import { ForgeLogo } from "@/components/ui/forge-mark";
import { PrismBackground } from "@/components/ui/prism-background";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { getSessionUser } from "@/lib/session";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  if (user) redirect("/workspace");

  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <PrismBackground />

      <header className="relative z-10 flex h-16 items-center justify-between px-6 lg:px-10">
        <Link href="/" aria-label="Forge Studio home">
          <ForgeLogo />
        </Link>
        <ThemeToggle />
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-6 py-16">
        {children}
      </main>
    </div>
  );
}
