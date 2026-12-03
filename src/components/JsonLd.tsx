import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";

export function JsonLd({ locale }: { locale: Locale }) {
  const description =
    locale === "id"
      ? "Produsen karung anyaman polypropylene, BOPP, dan kemasan fleksibel berkualitas ekspor sejak 1989."
      : "Export-grade polypropylene woven bags, BOPP, and flexible packaging manufacturer since 1989.";

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${site.url}/#organization`,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        logo: `${site.url}/images/logo-hardo.png`,
        image: `${site.url}/images/building.jpg`,
        description,
        foundingDate: "1989",
        telephone: site.phone,
        email: site.emails.marketing,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        areaServed: ["Indonesia", "Asia", "Europe", "Africa", "Americas"],
        sameAs: [site.socials.instagram, site.socials.facebook],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: site.phone,
            contactType: "sales",
            areaServed: "Worldwide",
            availableLanguage: ["Indonesian", "English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: locale === "en" ? `${site.url}/en` : site.url,
        name: site.name,
        description,
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: locale === "id" ? "id-ID" : "en-US",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
