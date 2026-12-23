import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Noto_Sans_Sinhala, Young_Serif } from "next/font/google";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";

const display = Young_Serif({
  variable: "--font-young-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const sans = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const sinhala = Noto_Sans_Sinhala({
  variable: "--font-noto-sinhala",
  subsets: ["sinhala"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  robots: { index: false, follow: false }, // a demo shouldn't show up in search results
  title: {
    default: "CeyLiving: handmade crafts and art from Sri Lankan makers",
    template: "%s | CeyLiving",
  },
  description:
    "Buy masks, batik, Beeralu lace, pottery, art and home decor directly from independent makers across Sri Lanka.",
};

export const viewport: Viewport = {
  themeColor: "#eef0e8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${sinhala.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded bg-forest px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <p role="note" className="bg-forest-deep px-4 py-2 text-center text-sm text-paper">
          Demo with sample shops and items. Nothing can be bought and nothing is saved.{" "}
          <Link href="/signin" className="font-semibold underline underline-offset-2">
            View as a customer, seller or admin
          </Link>
        </p>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  );
}
