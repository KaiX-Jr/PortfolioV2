import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, Space_Mono } from "next/font/google";
import { PORTFOLIO_BRAND } from "@/lib/presswork";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  preload: false,
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "600", "700"],
  display: "swap",
  preload: false,
});

const socialImage = {
  url: PORTFOLIO_BRAND.socialImage,
  width: 1200,
  height: 630,
  alt: "Swapnoneel Mondal — Software Engineering & Creative Development portfolio",
};

export const metadata: Metadata = {
  metadataBase: new URL(PORTFOLIO_BRAND.siteUrl),
  alternates: { canonical: "/" },
  title: PORTFOLIO_BRAND.title,
  description: PORTFOLIO_BRAND.description,
  authors: [{ name: PORTFOLIO_BRAND.name, url: PORTFOLIO_BRAND.siteUrl }],
  keywords: [
    PORTFOLIO_BRAND.name,
    PORTFOLIO_BRAND.handle,
    "Software Engineering Portfolio",
    "Creative Developer",
    "Frontend Engineering",
    "IEM Kolkata",
    "Next.js Developer",
    "Open Source",
    "Verselyr",
    "Computer Vision",
    "Interactive Web Development",
  ],
  openGraph: {
    title: PORTFOLIO_BRAND.title,
    description: PORTFOLIO_BRAND.description,
    type: "website",
    url: "/",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: PORTFOLIO_BRAND.title,
    description: PORTFOLIO_BRAND.description,
    images: [socialImage],
  },
  other: {
    "vibedprojects-verification": "61dd2da6c78fb1d37ccc53c95d6d9aaf",
    "page-type": "software",
    "site-kind": "software",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#EFE6D6",
};

const initThemeScript = `
  try {
    if (localStorage.getItem("presswork_theme") === "dark") {
      document.documentElement.dataset.theme = "dark";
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
      data-theme="light"
      suppressHydrationWarning
      className={`${bricolage.variable} ${spaceMono.variable} ${fraunces.variable}`}
    >
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23EFE6D6'/%3E%3Ccircle cx='12' cy='16' r='8' fill='%232B2F8F'/%3E%3Ccircle cx='20' cy='16' r='8' fill='%23FF5A36' fill-opacity='.85'/%3E%3C/svg%3E"
        />
        <script dangerouslySetInnerHTML={{ __html: initThemeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
