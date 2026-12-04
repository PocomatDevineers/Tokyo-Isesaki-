import type { Metadata } from "next";

export const SITE_NAME = "Tokyo Isesaki International Education Foundation";
export const SITE_SHORT_NAME = "Tokyo Isesaki";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://tokyoisesaki.edu.np")
).replace(/\/$/, "");

export const DEFAULT_DESCRIPTION =
  "Tokyo Isesaki International Education Foundation Pvt. Ltd. (MOEST 2082/83 Reg. No. 899) in New Road, Pokhara offers Japanese language classes (JLPT/NAT) and trusted Japan study & work visa counselling.";

export const CORE_KEYWORDS = [
  "Tokyo Isesaki",
  "Tokyo Isesaki International Education Foundation",
  "study in Japan from Nepal",
  "Japan consultancy in Pokhara",
  "Japanese language classes Pokhara",
  "JLPT preparation Pokhara",
  "NAT test preparation Pokhara",
  "Japan student visa Nepal",
  "Japan study and work counselling",
  "education consultancy New Road Pokhara",
  "Japanese language school admission Nepal",
  "SSW Japan counselling Pokhara ",
];

type PageSeoOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: PageSeoOptions): Metadata {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;

  return {
    title,
    description,
    ...(keywords ? { keywords: [...CORE_KEYWORDS, ...keywords] } : {}),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | ${SITE_SHORT_NAME}`,
      description,
      url: canonicalPath,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_SHORT_NAME}`,
      description,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
            googleBot: {
              index: false,
              follow: false,
            },
          },
        }
      : {}),
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "LocalBusiness"],
        "@id": `${SITE_URL}/#organization`,
        name: "Tokyo Isesaki International Education Foundation Pvt. Ltd.",
        alternateName: SITE_SHORT_NAME,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
          width: 680,
          height: 156,
        },
        image: `${SITE_URL}/logo.png`,
        description: DEFAULT_DESCRIPTION,
        telephone: "+977-61-577526",
        email: "tokyoisesaki88@gmail.com",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Near Baby Land, Ward 9, New Road",
          addressLocality: "Pokhara",
          addressRegion: "Gandaki Province",
          postalCode: "33700",
          addressCountry: "NP",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 28.2146,
          longitude: 83.9856,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+977-61-577526",
            contactType: "customer service",
            areaServed: "NP",
            availableLanguage: ["English", "Nepali", "Japanese"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+977-9846574759",
            contactType: "admissions",
            areaServed: "NP",
            availableLanguage: ["English", "Nepali", "Japanese"],
          },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Sunday",
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
            ],
            opens: "06:00",
            closes: "18:00",
          },
        ],
        sameAs: [
          "https://www.facebook.com/p/Tokyo-isesaki-International-education-foundation-100041318187193/",
          "https://www.bestforstudies.com/consultancy/tokyo-isesaki-international-education-foundation-pvt-ltd",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en",
      },
    ],
  };
}

export function getBreadcrumbJsonLd(name: string, path?: string) {
  const items: Record<string, unknown>[] = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
  ];
  if (path) {
    items.push({
      "@type": "ListItem",
      position: 2,
      name,
      item: `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`,
    });
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}
