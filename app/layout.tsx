import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--type-geist",
  weight: "100 900",
  display: "swap",
});

const ioskeley = localFont({
  src: "./fonts/IoskeleyMono-Regular.ttf",
  variable: "--type-ioskeley",
  weight: "400",
  display: "swap",
});

const goodBrush = localFont({
  src: "./fonts/good-brush.ttf",
  variable: "--type-good-brush",
  display: "swap",
});

const corzaSwash = localFont({
  src: "./fonts/corza-swash.otf",
  variable: "--type-corza-swash",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nicolas Angelo — Software Engineer",
  description: "Nicolas Angelo, a software engineer in New York City. Projects, capabilities, and contact.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${ioskeley.variable} ${goodBrush.variable} ${corzaSwash.variable}`}>
      <body>{children}</body>
    </html>
  );
}
