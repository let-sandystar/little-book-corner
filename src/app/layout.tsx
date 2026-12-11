import type { Metadata } from "next";
import { Geist_Pixel, Silkscreen } from "next/font/google";
import "./globals.css";
import Navbar from "@/Components/Blocks/Navbar/Navbar";

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: "400",
});

const geistPixel = Geist_Pixel({
  variable: "--font-geist-pixel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Little book corner",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistPixel.variable} ${silkscreen.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
