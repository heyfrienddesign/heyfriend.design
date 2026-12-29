import type { Metadata } from "next";
import { Anton, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Hey Friend Design Shop — Branding, Screen Printing & Product Design",
  description:
    "Hey Friend is a small design shop in San Clemente, CA. Screen printing, live pop-ups, branding, and product design under one roof. Request a free quote.",
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${anton.variable} h-full antialiased`}
    >
      <head>
        <meta property="og:title" content="Hey Friend Design Shop" />
        <meta
          property="og:description"
          content="Screen printing, live pop-ups, branding, and product design from a small shop in San Clemente. Request a free quote."
        />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hey Friend Design Shop" />
        <meta name="twitter:image" content="/og.jpg" />
      </head>
      <body className="min-h-full bg-paper text-ink">{children}</body>
    </html>
  );
}
