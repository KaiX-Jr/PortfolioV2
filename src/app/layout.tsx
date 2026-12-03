import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { name, siteUrl } from "@/lib/portfolio";
import "./globals.css";

const geist = Geist({ variable: "--geist", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--inter", subsets: ["latin"], display: "swap", preload: false });
const mono = Geist_Mono({ variable: "--geist-mono", subsets: ["latin"], display: "swap", preload: false });

const title = "Swapnoneel Mondal — Software Engineering & Creative Development";
const description = "Portfolio of Swapnoneel Mondal, a computer science student and creative developer building interactive websites, AI tools and open-source software.";
const socialImage = { url: "/social-preview.webp", width: 1200, height: 630, alt: "Swapnoneel Mondal’s portfolio with a green and indigo signal-field illustration" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title,
  description,
  authors: [{ name, url: siteUrl }],
  keywords: [
    name, "KaiX-Jr", "Software Engineering Portfolio", "Creative Developer", "Frontend Engineering",
    "IEM Kolkata", "Next.js Developer", "Open Source", "Verselyr", "Computer Vision", "Interactive Web Development",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    images: [socialImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  other: {
    "vibedprojects-verification": "61dd2da6c78fb1d37ccc53c95d6d9aaf",
    "page-type": "software",
    "site-kind": "software",
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#08080c" };

const setSavedTheme = `
  try {
    if (localStorage.getItem("portfolio_theme") === "light") {
      document.documentElement.dataset.theme = "light";
      document.addEventListener("DOMContentLoaded", () => {
        document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--bg").trim());
      }, { once: true });
    }
  } catch {}
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-type="software"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geist.variable} ${inter.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: setSavedTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
