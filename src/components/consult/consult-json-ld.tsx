import { consult } from "@/content/consult";
import { links, site, updated } from "@/content/profile";
import type { Locale } from "@/content/types";

/** The service for search engines and agents. The price is agreed in messages, so none is named. */
export function ConsultJsonLd({ locale }: { locale: Locale }) {
  const text = consult[locale];
  const url = `${site.url}${text.path}`;
  const formats = [...new Map(text.situations.map((one) => [one.fit, one])).values()];
  const home = `${site.url}${locale === "fa" ? "/fa" : "/"}`;
  const service = {
    "@type": "Service",
    "@id": `${site.url}/consult#service`,
    name: text.name,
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
      name: text.name,
      itemListElement: formats.map((one) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: one.fit, description: one.how },
      })),
    },
    potentialAction: { "@type": "ContactAction", target: links.telegram },
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      service,
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: text.meta.title,
        description: text.meta.description,
        inLanguage: locale,
        isPartOf: { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name.en, url: `${site.url}/` },
        dateModified: updated.consult,
        mainEntity: { "@id": service["@id"] },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: site.name[locale], item: home },
            { "@type": "ListItem", position: 2, name: text.name, item: url },
          ],
        },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
