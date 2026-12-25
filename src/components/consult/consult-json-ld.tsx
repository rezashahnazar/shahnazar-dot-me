import { consult } from "@/content/consult";
import { links, site } from "@/content/profile";
import type { Locale } from "@/content/types";

/** The service for search engines and agents. The price is agreed in messages, so none is named. */
export function ConsultJsonLd({ locale }: { locale: Locale }) {
  const text = consult[locale];
  const url = `${site.url}${text.path}`;
  const formats = [...new Map(text.situations.map((one) => [one.fit, one])).values()];
  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}/consult#service`,
    name: text.message.subject,
    description: text.meta.description,
    serviceType: "AI consulting",
    url,
    inLanguage: locale,
    provider: { "@type": "Person", "@id": `${site.url}/#person`, name: site.name.en, url: `${site.url}/` },
    areaServed: "Worldwide",
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: url,
      availableLanguage: ["fa", "en"],
    },
    audience: text.situations.map((one) => ({ "@type": "Audience", audienceType: one.say })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: text.message.subject,
      itemListElement: formats.map((one) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: one.fit, description: one.how },
      })),
    },
    potentialAction: { "@type": "ContactAction", target: links.telegram },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
