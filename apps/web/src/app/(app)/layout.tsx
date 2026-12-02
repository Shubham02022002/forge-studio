import { redirect } from "next/navigation";
import { AuthProvider } from "@/components/auth/auth-provider";
import { PrismBackground } from "@/components/ui/prism-background";
import { getSessionUser } from "@/lib/session";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  if (!user) redirect("/signin");

  return (
    <AuthProvider user={user}>
      <div className="relative h-dvh w-full overflow-hidden">
        <PrismBackground />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </AuthProvider>
  );
}
