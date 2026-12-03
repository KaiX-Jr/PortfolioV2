import { PressworkApp } from "@/components/presswork/PressworkApp";
import { name, projects, siteUrl, socialLinks } from "@/lib/portfolio";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}#person`,
      name,
      alternateName: "KaiX-Jr",
      url: siteUrl,
      sameAs: socialLinks.map(({ href }) => href),
    },
    ...projects.map((project) => ({
      "@type": "CreativeWork",
      name: project.name,
      description: project.detail,
      url: project.website ?? `${siteUrl}#${project.id}`,
      image: new URL(project.image, siteUrl).href,
      author: { "@id": `${siteUrl}#person` },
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
      <PressworkApp />
    </>
  );
}
