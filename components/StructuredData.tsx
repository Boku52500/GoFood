export default function StructuredData({ lang }: { lang: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GoFood",
    url: `https://gofood.ge/${lang}`,
    logo: "https://gofood.ge/logo.png",
    description:
      lang === "ka"
        ? "GoFood — B2B საკვების პლატფორმა, რომელიც ეხმარება ბიზნესებს გაზარდონ გაყიდვები კორპორატიული კლიენტებით."
        : "GoFood — B2B food platform helping restaurants grow sales through corporate clients and bulk food orders.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+995577908080",
      contactType: "customer service",
      email: "info@gofood.ge",
      availableLanguage: ["Georgian", "English"],
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "GE",
    },
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
