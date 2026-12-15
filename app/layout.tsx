import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted so a build never depends on fonts.gstatic.com being reachable.
const barlow = localFont({
  src: [
    { path: "../public/fonts/barlow-400.woff2", weight: "400" },
    { path: "../public/fonts/barlow-600.woff2", weight: "600" },
  ],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = localFont({
  src: [
    { path: "../public/fonts/barlow-condensed-600.woff2", weight: "600" },
    { path: "../public/fonts/barlow-condensed-800.woff2", weight: "800" },
  ],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fitcore.example"),
  title: {
    default: "FitCore Gym — Train with intent",
    template: "%s — FitCore Gym",
  },
  description:
    "A coach-led strength and conditioning gym in Islamabad. Clear plans, real coaching, and a floor built for the work.",
  openGraph: {
    title: "FitCore Gym — Train with intent",
    description:
      "A coach-led strength and conditioning gym in Islamabad. Clear plans, real coaching, and a floor built for the work.",
    type: "website",
    locale: "en_PK",
    images: [
      {
        url: "/images/hero-pullup.jpg",
        width: 1600,
        height: 1067,
        alt: "An athlete holding a strict pull-up in a gym.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FitCore Gym — Train with intent",
    description:
      "A coach-led strength and conditioning gym in Islamabad. Clear plans, real coaching, and a floor built for the work.",
    images: ["/images/hero-pullup.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#12100e",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${barlowCondensed.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-paper font-sans text-ink">{children}</body>
    </html>
  );
}
