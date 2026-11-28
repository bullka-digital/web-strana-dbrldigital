import { faqs } from "@/data/faq";
import { CONTACT_EMAIL, CONTACT_PHONE, SITE_URL } from "@/data/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}#organization`,
      name: "DBRL DIGITAL",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      ...(CONTACT_PHONE ? { telephone: CONTACT_PHONE } : {}),
      description:
        "DBRL DIGITAL izrađuje poslovne sajtove, online prodavnice i web aplikacije za firme u Srbiji. Nudimo i održavanje nakon objave.",
      areaServed: "RS",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      name: "DBRL DIGITAL",
      url: SITE_URL,
      inLanguage: "sr",
      publisher: { "@id": `${SITE_URL}#organization` },
    },
    ...(faqs.length > 0
      ? [
          {
            "@type": "FAQPage",
            "@id": `${SITE_URL}#faq`,
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ]
      : []),
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
