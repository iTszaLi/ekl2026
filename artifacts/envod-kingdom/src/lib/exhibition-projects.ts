/**
 * Verified exhibition project references (case studies).
 *
 * RULE: add a project here only when ENVOD holds evidence that it handled the
 * work (job file, invoice, bill of lading / airway bill, customs declaration,
 * organiser or client confirmation, or ENVOD's own photographs) AND the owner
 * has approved publication. Never add placeholder, sample or "typical" projects.
 *
 * While this list is empty, no case-study route, sitemap URL or hub section is
 * produced, so the live site is unchanged. See docs/exhibition-projects.md.
 */

export type ProjectCopy = { en: string; ar: string };

export type ProjectCity =
  | "riyadh"
  | "jeddah"
  | "dammam"
  | "al-khobar"
  | "dhahran"
  | "jubail"
  | "makkah"
  | "madinah"
  | "alula"
  | "other-saudi";

export type ProjectService =
  | "international-freight"
  | "air-freight"
  | "sea-freight"
  | "gcc-road-freight"
  | "customs-clearance"
  | "ata-carnet"
  | "temporary-import"
  | "packing-crating"
  | "storage"
  | "venue-delivery"
  | "on-site-handling"
  | "return-re-export";

export type EvidenceType =
  | "job-file"
  | "invoice"
  | "transport-document"
  | "customs-declaration"
  | "ata-carnet-record"
  | "organiser-confirmation"
  | "client-confirmation"
  | "envod-photographs";

export type ProjectImage = {
  /** Path under /public, e.g. "/images/projects/leap-2026/unloading.webp". */
  src: string;
  width: number;
  height: number;
  alt: ProjectCopy;
  caption?: ProjectCopy;
};

export type ExhibitionProject = {
  /** URL slug: lowercase words joined by hyphens, e.g. "leap-2026-riyadh-front". */
  slug: string;
  /** Page H1, e.g. "LEAP 2026: exhibitor freight and venue delivery in Riyadh". */
  title: ProjectCopy;
  /** Optional <title>; defaults to "<title> | ENVOD KINGDOM". Keep under ~60 characters. */
  seoTitle?: ProjectCopy;
  /** Meta description and card summary, 50–160 characters in each language. */
  summary: ProjectCopy;
  event: {
    name: ProjectCopy;
    year: number;
    /** Exact dates if known, written as they should appear, e.g. "4–7 February 2026". */
    dates?: ProjectCopy;
    /** Organiser's official event website, if one exists. */
    officialUrl?: string;
  };
  city: ProjectCity;
  venue: ProjectCopy;
  /** Who engaged ENVOD, described without a name unless clientNamePermission is true. */
  clientDescription: ProjectCopy;
  clientName?: ProjectCopy;
  /** Must be true for clientName to be published. */
  clientNamePermission?: boolean;
  /** ENVOD's actual role, e.g. "Freight forwarder for one exhibitor's stand and machinery". */
  role: ProjectCopy;
  /** Services ENVOD actually performed on this job. */
  services: ProjectService[];
  /** What was shipped and from where, e.g. "Two 40ft containers of machinery from Germany". */
  cargo: ProjectCopy;
  overview: ProjectCopy[];
  customsNote?: ProjectCopy;
  deliveryNote?: ProjectCopy;
  returnNote?: ProjectCopy;
  /** Only measurable, documented results (pieces, tonnes, timings from the job file). */
  outcomes?: ProjectCopy[];
  /** A client quote, published only with written permission. */
  testimonial?: { quote: ProjectCopy; attribution: ProjectCopy; permissionConfirmed: boolean };
  images?: ProjectImage[];
  /** Internal proof record. Evidence types are shown on the page; the reference is not. */
  evidence: {
    types: EvidenceType[];
    /** ENVOD job / file number, kept for audit. Not rendered. */
    internalReference: string;
    /** Name of the ENVOD manager who approved publication. Not rendered. */
    approvedBy: string;
    /** ISO date of approval, e.g. "2026-12-06". Used as the article date. */
    approvedOn: string;
  };
};

export const EXHIBITION_PROJECTS_PATH = "/exhibition-projects";

/** Verified projects only. Empty until evidence-backed projects are approved. */
export const EXHIBITION_PROJECTS: ExhibitionProject[] = [];

export const PROJECT_CITY_LABELS: Record<ProjectCity, ProjectCopy> = {
  riyadh: { en: "Riyadh", ar: "الرياض" },
  jeddah: { en: "Jeddah", ar: "جدة" },
  dammam: { en: "Dammam", ar: "الدمام" },
  "al-khobar": { en: "Al Khobar", ar: "الخبر" },
  dhahran: { en: "Dhahran", ar: "الظهران" },
  jubail: { en: "Jubail", ar: "الجبيل" },
  makkah: { en: "Makkah", ar: "مكة المكرمة" },
  madinah: { en: "Madinah", ar: "المدينة المنورة" },
  alula: { en: "AlUla", ar: "العُلا" },
  "other-saudi": { en: "Saudi Arabia", ar: "المملكة العربية السعودية" },
};

/** Where each city's planning notes live on the exhibition service page. */
export const PROJECT_CITY_LINKS: Record<ProjectCity, string> = {
  riyadh: "/services/exhibition-logistics#exhibition-logistics-riyadh",
  jeddah: "/services/exhibition-logistics#exhibition-logistics-jeddah",
  dammam: "/services/exhibition-logistics#exhibition-logistics-dammam-eastern-province",
  "al-khobar": "/services/exhibition-logistics#exhibition-logistics-dammam-eastern-province",
  dhahran: "/services/exhibition-logistics#exhibition-logistics-dammam-eastern-province",
  jubail: "/services/exhibition-logistics#exhibition-logistics-dammam-eastern-province",
  makkah: "/services/exhibition-logistics",
  madinah: "/services/exhibition-logistics",
  alula: "/services/exhibition-logistics",
  "other-saudi": "/services/exhibition-logistics",
};

export const PROJECT_SERVICE_LABELS: Record<ProjectService, ProjectCopy & { href?: string }> = {
  "international-freight": { en: "International freight coordination", ar: "تنسيق الشحن الدولي", href: "/services/freight-forwarding" },
  "air-freight": { en: "Air freight", ar: "الشحن الجوي", href: "/services/air-freight" },
  "sea-freight": { en: "Sea freight", ar: "الشحن البحري", href: "/services/ocean-freight" },
  "gcc-road-freight": { en: "GCC road transport", ar: "النقل البري الخليجي", href: "/services/gcc-transportation" },
  "customs-clearance": { en: "Customs clearance", ar: "التخليص الجمركي", href: "/services/customs-clearance" },
  "ata-carnet": { en: "ATA Carnet handling", ar: "معالجة كارنيه ATA", href: "/services/ata-carnet" },
  "temporary-import": { en: "Temporary import", ar: "الإدخال المؤقت", href: "/guides/temporary-import-re-export-exhibition-goods-saudi-arabia" },
  "packing-crating": { en: "Packing and crating", ar: "التعبئة والتغليف", href: "/services/packaging-crating" },
  storage: { en: "Storage before or after the event", ar: "التخزين قبل الفعالية أو بعدها", href: "/services/warehousing" },
  "venue-delivery": { en: "Delivery to the venue", ar: "التسليم إلى موقع الفعالية" },
  "on-site-handling": { en: "On-site handling coordination", ar: "تنسيق المناولة في الموقع" },
  "return-re-export": { en: "Return shipment or re-export", ar: "شحنة العودة أو إعادة التصدير" },
};

export const EVIDENCE_TYPE_LABELS: Record<EvidenceType, ProjectCopy> = {
  "job-file": { en: "ENVOD job file", ar: "ملف العملية لدى إنفود" },
  invoice: { en: "Invoice", ar: "فاتورة" },
  "transport-document": { en: "Bill of lading or airway bill", ar: "بوليصة شحن بحري أو جوي" },
  "customs-declaration": { en: "Customs declaration", ar: "بيان جمركي" },
  "ata-carnet-record": { en: "ATA Carnet record", ar: "سجل كارنيه ATA" },
  "organiser-confirmation": { en: "Organiser confirmation", ar: "تأكيد من المنظّم" },
  "client-confirmation": { en: "Client confirmation", ar: "تأكيد من العميل" },
  "envod-photographs": { en: "ENVOD's own photographs", ar: "صور التقطتها إنفود" },
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const PLACEHOLDER = /lorem|ipsum|placeholder|example|sample|\{\{|\bTBD\b|\bTODO\b|xxx/i;

function copyProblems(label: string, copy: ProjectCopy | undefined, required: boolean): string[] {
  if (!copy) return required ? [`${label} is missing`] : [];
  const problems: string[] = [];
  for (const lang of ["en", "ar"] as const) {
    const text = copy[lang]?.trim() ?? "";
    if (!text) problems.push(`${label}.${lang} is empty`);
    else if (PLACEHOLDER.test(text)) problems.push(`${label}.${lang} looks like placeholder text`);
  }
  if (copy.ar && !/[؀-ۿ]/.test(copy.ar)) problems.push(`${label}.ar is not Arabic`);
  return problems;
}

/** Returns every problem that would make a project unsafe to publish. */
export function exhibitionProjectProblems(
  project: ExhibitionProject,
  today: Date = new Date(),
): string[] {
  const p: string[] = [];
  const id = project.slug || "(no slug)";
  if (!SLUG_PATTERN.test(project.slug)) p.push("slug must be lowercase words joined by hyphens");
  p.push(...copyProblems("title", project.title, true));
  p.push(...copyProblems("seoTitle", project.seoTitle, false));
  p.push(...copyProblems("summary", project.summary, true));
  for (const lang of ["en", "ar"] as const) {
    const length = project.summary?.[lang]?.length ?? 0;
    if (length && (length < 50 || length > 160)) p.push(`summary.${lang} must be 50–160 characters (is ${length})`);
  }
  p.push(...copyProblems("event.name", project.event?.name, true));
  p.push(...copyProblems("event.dates", project.event?.dates, false));
  const year = project.event?.year;
  if (!Number.isInteger(year) || year < 2000 || year > today.getFullYear()) {
    p.push("event.year must be a past or current year (projects cannot be in the future)");
  }
  if (project.event?.officialUrl && !/^https:\/\//.test(project.event.officialUrl)) {
    p.push("event.officialUrl must start with https://");
  }
  if (!PROJECT_CITY_LABELS[project.city]) p.push("city is not a known Saudi city key");
  p.push(...copyProblems("venue", project.venue, true));
  p.push(...copyProblems("clientDescription", project.clientDescription, true));
  if (project.clientName) {
    p.push(...copyProblems("clientName", project.clientName, true));
    if (project.clientNamePermission !== true) p.push("clientName needs clientNamePermission: true");
  }
  p.push(...copyProblems("role", project.role, true));
  if (!project.services?.length) p.push("services must list at least one service ENVOD performed");
  for (const service of project.services ?? []) {
    if (!PROJECT_SERVICE_LABELS[service]) p.push(`unknown service "${service}"`);
  }
  p.push(...copyProblems("cargo", project.cargo, true));
  if (!project.overview?.length) p.push("overview needs at least one paragraph");
  project.overview?.forEach((para, i) => p.push(...copyProblems(`overview[${i}]`, para, true)));
  p.push(...copyProblems("customsNote", project.customsNote, false));
  p.push(...copyProblems("deliveryNote", project.deliveryNote, false));
  p.push(...copyProblems("returnNote", project.returnNote, false));
  project.outcomes?.forEach((o, i) => p.push(...copyProblems(`outcomes[${i}]`, o, true)));
  if (project.testimonial) {
    p.push(...copyProblems("testimonial.quote", project.testimonial.quote, true));
    p.push(...copyProblems("testimonial.attribution", project.testimonial.attribution, true));
    if (project.testimonial.permissionConfirmed !== true) p.push("testimonial needs permissionConfirmed: true");
  }
  project.images?.forEach((img, i) => {
    if (!/^\/images\/[a-z0-9/_.-]+\.(webp|avif|jpe?g|png)$/i.test(img.src)) p.push(`images[${i}].src must be a /images/… file path`);
    if (!(img.width > 0 && img.height > 0)) p.push(`images[${i}] needs width and height`);
    p.push(...copyProblems(`images[${i}].alt`, img.alt, true));
    p.push(...copyProblems(`images[${i}].caption`, img.caption, false));
  });
  const ev = project.evidence;
  if (!ev?.types?.length) p.push("evidence.types must list at least one kind of proof");
  for (const type of ev?.types ?? []) {
    if (!EVIDENCE_TYPE_LABELS[type]) p.push(`unknown evidence type "${type}"`);
  }
  if (!ev?.internalReference?.trim()) p.push("evidence.internalReference (ENVOD job number) is required");
  if (!ev?.approvedBy?.trim()) p.push("evidence.approvedBy is required");
  if (!ISO_DATE.test(ev?.approvedOn ?? "") || Number.isNaN(Date.parse(ev.approvedOn))) {
    p.push("evidence.approvedOn must be an ISO date (YYYY-MM-DD)");
  } else if (Date.parse(ev.approvedOn) > today.getTime()) {
    p.push("evidence.approvedOn cannot be in the future");
  }
  return p.map((problem) => `${id}: ${problem}`);
}

/** Throws if any project is unsafe to publish or two projects share a slug. */
export function assertValidExhibitionProjects(projects: readonly ExhibitionProject[]): void {
  const problems = projects.flatMap((project) => exhibitionProjectProblems(project));
  const seen = new Set<string>();
  for (const { slug } of projects) {
    if (seen.has(slug)) problems.push(`${slug}: duplicate slug`);
    seen.add(slug);
  }
  if (problems.length) {
    throw new Error(`Exhibition project data is not publishable:\n- ${problems.join("\n- ")}`);
  }
}

assertValidExhibitionProjects(EXHIBITION_PROJECTS);

/** Newest event first. */
export const SORTED_EXHIBITION_PROJECTS: readonly ExhibitionProject[] = [...EXHIBITION_PROJECTS].sort(
  (a, b) => b.event.year - a.event.year || a.slug.localeCompare(b.slug),
);

export const EXHIBITION_PROJECT_BY_SLUG: Readonly<Record<string, ExhibitionProject>> = Object.fromEntries(
  EXHIBITION_PROJECTS.map((project) => [project.slug, project]),
);

export function exhibitionProjectPath(slug: string): string {
  return `${EXHIBITION_PROJECTS_PATH}/${slug}`;
}

export const EXHIBITION_PROJECT_ROUTES: string[] = EXHIBITION_PROJECTS.map((project) =>
  exhibitionProjectPath(project.slug),
);
