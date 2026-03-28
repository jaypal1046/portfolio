import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Jayprakash Pal | Flutter & Dart Mobile Developer",
  description:
    "Portfolio of Jayprakash Pal, a Flutter and Dart specialist delivering scalable fintech, health-tech, and cross-platform mobile products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        <div className="grainOverlay" />
        {children}
      </body>
    </html>
  );
}
