import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProfileMax AI — Get More Matches. Instantly.",
  description: "AI-optimized dating bios, prompts, and openers in seconds. Stop swiping in the dark.",
  keywords: ["dating profile", "AI", "dating bio", "tinder", "hinge", "bumble", "dating tips"],
  openGraph: {
    title: "ProfileMax AI — Get More Matches. Instantly.",
    description: "AI-optimized dating bios, prompts, and openers in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
