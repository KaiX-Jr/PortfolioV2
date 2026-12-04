import type { Metadata } from "next";
import { FaqSection } from "@/components/presswork/FaqSection";
import { HowSection } from "@/components/presswork/HowSection";
import { PressworkApp } from "@/components/presswork/PressworkApp";
import { StackSection } from "@/components/presswork/StackSection";
import { name, projects, siteUrl, socialLinks } from "@/lib/portfolio";
import { PORTFOLIO_BRAND } from "@/lib/presswork";

const { title, description, handle } = PORTFOLIO_BRAND;
const socialImage = {
  url: new URL(PORTFOLIO_BRAND.socialImage, siteUrl).href,
  width: 1200,
  height: 630,
  alt: `${name}’s software development portfolio`,
  type: "image/webp",
};

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name, url: siteUrl }],
  // Use absolute URLs without metadataBase so Next.js preserves the root slash.
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: name,
    title,
    description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

const personId = `${siteUrl}#person`;
const websiteId = `${siteUrl}#website`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}#profile`,
      url: siteUrl,
      name: title,
      description,
      mainEntity: { "@id": personId },
      isPartOf: { "@id": websiteId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name,
      alternateName: handle,
      url: siteUrl,
      description: "Software developer and Computer Science & Engineering (IoT) student at IEM Kolkata.",
      sameAs: socialLinks.map(({ href }) => href),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name,
      url: siteUrl,
      publisher: { "@id": personId },
    },
    ...projects.map((project) => ({
      "@type": "CreativeWork",
      name: project.name,
      description: project.detail,
      url: project.website ?? `${siteUrl}#${project.id}`,
      image: new URL(project.image, siteUrl).href,
      author: { "@id": personId },
    })),
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <PressworkApp approach={<HowSection />} stack={<StackSection />} faq={<FaqSection />} />
    </>
  );
}
