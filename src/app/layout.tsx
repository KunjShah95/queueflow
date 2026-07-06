import type { Metadata } from "next";
import { Inter, Instrument_Serif, DM_Mono } from "next/font/google";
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
      className={`${inter.variable} ${instrumentSerif.variable} ${dmMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
