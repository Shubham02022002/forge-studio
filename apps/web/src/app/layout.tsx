import type { Metadata, Viewport } from "next";
import { Geist_Mono, Inter, Roboto } from "next/font/google";
import { AgentationWidget } from "@/components/dev/agentation-widget";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Forge Studio — Build full-stack apps by voice",
    template: "%s · Forge Studio",
  },
  description:
    "Describe what you want to build and Forge Studio ships it. Clarifying questions until the spec is complete, a real sandbox, and code that lands in your own GitHub.",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfdfe" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0f" },
  ],
};

const themeScript = `(function(){try{var s=localStorage.getItem("forge-theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(err){document.documentElement.classList.add("dark")}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${roboto.variable} ${geistMono.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        {children}
        <AgentationWidget />
      </body>
    </html>
  );
}
