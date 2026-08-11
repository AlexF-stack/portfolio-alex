import { profile } from "@/content/profile";
import { SITE_URL } from "@/lib/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${profile.brand} — Portfolio officiel`,
        description: profile.pitch,
        inLanguage: "fr-BJ",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: `${profile.brand} — ${profile.title}`,
        description: profile.pitch,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/og-preview.jpg`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.name,
        alternateName: profile.brand,
        jobTitle: profile.title,
        description: profile.pitch,
        url: SITE_URL,
        image: `${SITE_URL}/images/portrait.png`,
        email: profile.email,
        telephone: profile.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Cotonou",
          addressCountry: "BJ",
        },
        sameAs: [
          profile.github,
          profile.facebook,
          profile.instagram,
          "https://geniaproject.vercel.app",
        ],
        worksFor: {
          "@type": "Organization",
          name: profile.org,
          url: "https://geniaproject.vercel.app",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
