import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, DM_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react"
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://queueflow.ai"),
  title: {
    default: "QueueFlow AI — Queue intelligence that respects your time",
    template: "%s · QueueFlow AI",
  },
  description:
    "Eliminate waiting room anxiety. QueueFlow AI's predictive queue management helps businesses serve customers faster with AI-powered scheduling and real-time tracking.",
  openGraph: {
    title: "QueueFlow AI — Queue intelligence that respects your time",
    description:
      "Eliminate waiting room anxiety with AI-powered queue management and predictive scheduling.",
    type: "website",
    locale: "en_US",
    siteName: "QueueFlow AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "QueueFlow AI — Queue intelligence that respects your time",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "QueueFlow AI — Queue intelligence that respects your time",
    description:
      "Eliminate waiting room anxiety. AI-powered queue management and predictive scheduling.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1b34",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
