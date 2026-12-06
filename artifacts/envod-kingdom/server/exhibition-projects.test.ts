import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import {
  EXHIBITION_PROJECTS,
  EXHIBITION_PROJECT_ROUTES,
  assertValidExhibitionProjects,
  exhibitionProjectProblems,
  type ExhibitionProject,
} from "../src/lib/exhibition-projects";
import { exhibitionProjectSeo } from "../src/lib/exhibition-project-seo";
import { ENGLISH_CONTENT_ROUTES, getSeoForPath } from "../src/lib/seo-config";

// Test-only fixture. It is never added to EXHIBITION_PROJECTS and is not a real project.
const FIXTURE: ExhibitionProject = {
  slug: "fixture-trade-show-riyadh-2025",
  title: { en: "Fixture trade show freight to Riyadh", ar: "شحن معرض تجريبي إلى الرياض" },
  summary: {
    en: "Unit-test fixture describing freight, customs and venue delivery for a trade show stand in Riyadh.",
    ar: "بيانات اختبار تصف الشحن والتخليص الجمركي والتوصيل إلى موقع معرض تجاري في مدينة الرياض لأغراض الاختبار فقط.",
  },
  event: { name: { en: "Fixture Trade Show", ar: "معرض الاختبار التجاري" }, year: 2025 },
  city: "riyadh",
  venue: { en: "Fixture Exhibition Centre", ar: "مركز معارض الاختبار" },
  clientDescription: { en: "An international exhibitor", ar: "عارض دولي" },
  role: { en: "Freight forwarder for the exhibitor", ar: "وكيل شحن للعارض" },
  services: ["air-freight", "customs-clearance", "venue-delivery"],
  cargo: { en: "Stand materials and display units", ar: "مواد الجناح ووحدات العرض" },
  overview: [{ en: "Fixture paragraph for tests.", ar: "فقرة اختبار." }],
  evidence: {
    types: ["job-file", "transport-document"],
    internalReference: "TEST-0001",
    approvedBy: "Test runner",
    approvedOn: "2025-12-01",
  },
};

const TODAY = new Date("2026-12-06T00:00:00Z");

test("the shipped project list is publishable and produces no routes while empty", () => {
  assert.doesNotThrow(() => assertValidExhibitionProjects(EXHIBITION_PROJECTS));
  assert.equal(EXHIBITION_PROJECT_ROUTES.length, EXHIBITION_PROJECTS.length);
  for (const route of EXHIBITION_PROJECT_ROUTES) assert.ok(ENGLISH_CONTENT_ROUTES.includes(route));
  if (!EXHIBITION_PROJECTS.length) {
    assert.ok(!ENGLISH_CONTENT_ROUTES.some((route) => route.startsWith("/exhibition-projects")));
  }
});

test("every image in a published project exists in public/", () => {
  for (const project of EXHIBITION_PROJECTS) {
    for (const image of project.images ?? []) {
      assert.ok(existsSync(join(process.cwd(), "public", image.src)), `${project.slug}: missing ${image.src}`);
    }
  }
});

test("a complete, evidenced project passes validation", () => {
  assert.deepEqual(exhibitionProjectProblems(FIXTURE, TODAY), []);
});

test("projects without evidence or approval are rejected", () => {
  const problems = exhibitionProjectProblems(
    { ...FIXTURE, evidence: { types: [], internalReference: "", approvedBy: "", approvedOn: "soon" } },
    TODAY,
  );
  assert.ok(problems.some((p) => p.includes("evidence.types")));
  assert.ok(problems.some((p) => p.includes("internalReference")));
  assert.ok(problems.some((p) => p.includes("approvedBy")));
  assert.ok(problems.some((p) => p.includes("approvedOn")));
});

test("placeholder, untranslated, future or unpermitted content is rejected", () => {
  const cases: Array<[Partial<ExhibitionProject>, string]> = [
    [{ title: { en: "Lorem ipsum project", ar: "مشروع" } }, "placeholder"],
    [{ venue: { en: "Venue {{name}}", ar: "الموقع" } }, "placeholder"],
    [{ cargo: { en: "Stand materials", ar: "Stand materials" } }, "not Arabic"],
    [{ event: { ...FIXTURE.event, year: 2027 } }, "event.year"],
    [{ clientName: { en: "Named Client Co", ar: "شركة العميل" } }, "clientNamePermission"],
    [{ testimonial: { quote: { en: "Great work", ar: "عمل رائع" }, attribution: { en: "A client", ar: "عميل" }, permissionConfirmed: false } }, "permissionConfirmed"],
    [{ services: [] }, "services"],
    [{ evidence: { ...FIXTURE.evidence, approvedOn: "2027-01-01" } }, "future"],
    [{ images: [{ src: "https://cdn.invalid/x.jpg", width: 0, height: 0, alt: { en: "Stand", ar: "جناح" } }] }, "images[0]"],
  ];
  for (const [patch, expected] of cases) {
    const problems = exhibitionProjectProblems({ ...FIXTURE, ...patch }, TODAY);
    assert.ok(problems.some((p) => p.includes(expected)), `expected "${expected}" in ${JSON.stringify(problems)}`);
  }
});

test("duplicate slugs are rejected", () => {
  assert.throws(() => assertValidExhibitionProjects([FIXTURE, FIXTURE]), /duplicate slug/);
});

test("project SEO emits Article and breadcrumbs only, never Event or Review", () => {
  for (const language of ["en", "ar"] as const) {
    const seo = exhibitionProjectSeo(FIXTURE, language);
    const prefix = language === "ar" ? "/ar" : "";
    assert.equal(seo.canonicalPath, `${prefix}/exhibition-projects/${FIXTURE.slug}`);
    assert.equal(seo.type, "article");
    const graph = seo.jsonLd as Array<Record<string, unknown>>;
    const types = graph.map((node) => node["@type"]);
    assert.deepEqual(types, ["Article", "BreadcrumbList"]);
    const json = JSON.stringify(graph);
    assert.ok(!/"@type":"(Event|Review|AggregateRating)"/.test(json));
    assert.ok(json.includes(FIXTURE.evidence.approvedOn));
    assert.ok(!json.includes(FIXTURE.evidence.internalReference), "internal job reference must stay private");
  }
});

test("unknown project paths fall back to default SEO", () => {
  const seo = getSeoForPath("/exhibition-projects/not-a-real-project", "en");
  assert.notEqual(seo.type, "article");
});
