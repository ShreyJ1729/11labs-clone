import type { Metadata } from "next";
import { Inter, Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Substitute for Waldenburg (proprietary) — Geist has a similar geometric grotesque feel.
const geist = Geist({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Free AI Voice Generator & Voice Agents Platform | ElevenLabs",
  description:
    "Create lifelike speech with our AI voice generator and voice agents platform. Access 5,000+ voices in 70+ languages with secure APIs and SDKs.",
  metadataBase: new URL("https://elevenlabs.io"),
  openGraph: {
    title: "Free AI Voice Generator & Voice Agents Platform | ElevenLabs",
    description:
      "Create lifelike speech with our AI voice generator and voice agents platform. Access 5,000+ voices in 70+ languages with secure APIs and SDKs.",
    siteName: "ElevenLabs",
    images: [{ url: "/seo/cover.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free AI Voice Generator & Voice Agents Platform | ElevenLabs",
    description:
      "Create lifelike speech with our AI voice generator and voice agents platform.",
    images: ["/seo/cover.png"],
    creator: "@elevenlabs",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geist.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-eggshell text-black antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
