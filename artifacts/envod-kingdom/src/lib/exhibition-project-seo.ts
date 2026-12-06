import type { SeoConfig } from "./seo";
import { OG_IMAGE, SITE_URL, toAbsolute } from "./seo-paths";
import { EXHIBITION_HUB_PATH } from "./exhibition-authority-content";
import {
  PROJECT_CITY_LABELS,
  PROJECT_SERVICE_LABELS,
  exhibitionProjectPath,
  type ExhibitionProject,
} from "./exhibition-projects";

const ORG_ID = `${SITE_URL}/#organization`;

type Language = "en" | "ar";

function localized(path: string, language: Language): string {
  return language === "ar" ? `/ar${path}` : path;
}

/** Article + BreadcrumbList for one verified project. No Event or Review schema is emitted. */
export function exhibitionProjectStructuredData(
  project: ExhibitionProject,
  language: Language,
): Array<Record<string, unknown>> {
  const path = localized(exhibitionProjectPath(project.slug), language);
  const url = toAbsolute(path);
  const city = PROJECT_CITY_LABELS[project.city][language];
  const country = language === "ar" ? "المملكة العربية السعودية" : "Saudi Arabia";
  const images = (project.images ?? []).map((image) => toAbsolute(image.src));
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: project.title[language],
      description: project.summary[language],
      inLanguage: language === "ar" ? "ar-SA" : "en-SA",
      url,
      mainEntityOfPage: url,
      datePublished: project.evidence.approvedOn,
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": `${SITE_URL}/#website` },
      image: images.length ? images : [OG_IMAGE],
      about: {
        "@type": "Service",
        name: language === "ar" ? "لوجستيات المعارض والفعاليات" : "Exhibition and event logistics",
        provider: { "@id": ORG_ID },
        serviceType: project.services.map((service) => PROJECT_SERVICE_LABELS[service][language]),
        areaServed: {
          "@type": "City",
          name: city,
          containedInPlace: { "@type": "Country", name: country },
        },
      },
      contentLocation: {
        "@type": "Place",
        name: project.venue[language],
        address: {
          "@type": "PostalAddress",
          addressLocality: city,
          addressCountry: "SA",
        },
      },
      keywords: [
        project.event.name[language],
        String(project.event.year),
        city,
        language === "ar" ? "لوجستيات المعارض" : "exhibition logistics",
      ].join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: language === "ar" ? "الرئيسية" : "Home", path: language === "ar" ? "/ar" : "/" },
        {
          name: language === "ar" ? "لوجستيات المعارض والفعاليات" : "Exhibition & Event Logistics",
          path: localized(EXHIBITION_HUB_PATH, language),
        },
        { name: project.title[language], path },
      ].map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: toAbsolute(item.path),
      })),
    },
  ];
}

export function exhibitionProjectSeo(project: ExhibitionProject, language: Language): SeoConfig {
  const title = project.seoTitle
    ? project.seoTitle[language]
    : language === "ar"
      ? `${project.title.ar} | إنفود كينغدوم`
      : `${project.title.en} | ENVOD KINGDOM`;
  const firstImage = project.images?.[0];
  return {
    title,
    description: project.summary[language],
    canonicalPath: localized(exhibitionProjectPath(project.slug), language),
    image: firstImage ? toAbsolute(firstImage.src) : OG_IMAGE,
    imageAlt: firstImage ? firstImage.alt[language] : undefined,
    type: "article",
    jsonLd: exhibitionProjectStructuredData(project, language),
  };
}
