import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, IBM_Plex_Serif } from "next/font/google";
import { cx } from "./utils/joinClassNames";
import { AsciiArt } from "./components/AsciiArt";
import { initializeMode, initializeTheme } from "./utils/themeSwitch";
import Script from "next/script";
import { SetClientWidthCss } from "./utils/SetClientWidthCss";
import ogImage from "../media/lfs-media/og_image.png";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";

import "./reset.css";
import "./globals.css";

const PlexSans = IBM_Plex_Sans({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  style: ["italic", "normal"],
  variable: "--plex-font-family-sans",
});

const PlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--plex-font-family-mono",
});

const PlexSerif = IBM_Plex_Serif({
  weight: ["400"],
  subsets: ["latin"],
  style: ["italic"],
  variable: "--plex-font-family-serif",
});

export const metadata: Metadata = {
  title: "James Bradford / UX Engineer",
  description:
    "James Bradford is UX Engineer (User Research, UX Design, and UI Development) currently working on the Microsoft AI Foundry design team focusing on integrating LLM code gen into prototyping design systems, and dev handoff.",
  openGraph: {
    images: {
      url: ogImage.src,
      alt: "Graphic with jb logo and text: James Bradford / UX Design / UI Development",
      type: "image/png",
      width: 1200,
      height: 630,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cx(PlexSans.variable, PlexMono.variable, PlexSerif.variable)}
      data-theme="light"
      suppressHydrationWarning
    >
      <body>
        <Script id="initializeTheme" strategy="beforeInteractive">
          {initializeTheme}
        </Script>
        <Script id="initializeMode" strategy="beforeInteractive">
          {initializeMode}
        </Script>
        {children}
        <AsciiArt />
        <SetClientWidthCss />
        <Analytics />
        <GoogleAnalytics gaId="G-M720N5B0NN" />
      </body>
    </html>
  );
}
