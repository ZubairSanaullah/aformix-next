export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.aformix.com/#organization",
        name: "Aformix",
        url: "https://www.aformix.com",
        logo: "https://www.aformix.com/android-chrome-512.png",
        image: "https://www.aformix.com/android-chrome-512.png",
        description:
          "Aformix is a digital product studio building software systems, digital products, and technology IP.",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "hello@aformix.com",
          availableLanguage: ["English"],
        },
        knowsAbout: [
          "Next.js",
          "React",
          "TypeScript",
          "Software Engineering",
          "Product Engineering",
          "Cloud Systems",
        ],

        sameAs: [
          "https://www.linkedin.com/in/aformix-tech-173393413/",
          "https://www.instagram.com/aformixtech/",
          "https://x.com/Afromixtech"
        ]
      },

      {
        "@type": "WebSite",
        "@id": "https://www.aformix.com/#website",
        "url": "https://www.aformix.com",
        "name": "Aformix",
        "publisher": {
          "@id": "https://www.aformix.com/#organization"
        },
        "inLanguage": "en"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd),
      }}
    />
  );
}