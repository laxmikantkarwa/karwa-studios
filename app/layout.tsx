import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk, Syne } from "next/font/google";
import SmoothScroll from "@/components/smooth-scroll";
import "./globals.css";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--ff-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--ff-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--ff-mono",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--ff-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--ff-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karwa® Studios — Laxmikant Karwa, Creative Engineering",
  description:
    "Laxmikant Karwa — frontend architect and creative engineer building thoughtful, scalable, and engaging digital systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${grotesk.variable} ${inter.variable} ${mono.variable} ${syne.variable} ${jakarta.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-surface-base text-text-primary antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
