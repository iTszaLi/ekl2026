import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, MapPin, Quote } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { EXHIBITION_HUB_PATH } from "@/lib/exhibition-authority-content";
import {
  EVIDENCE_TYPE_LABELS,
  EXHIBITION_PROJECT_BY_SLUG,
  PROJECT_CITY_LABELS,
  PROJECT_CITY_LINKS,
  PROJECT_SERVICE_LABELS,
  type ProjectCopy,
} from "@/lib/exhibition-projects";

export default function ExhibitionProjectPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const project = EXHIBITION_PROJECT_BY_SLUG[slug];
  const { t, isRtl } = useLanguage();
  const text = (copy: ProjectCopy) => t(copy.en, copy.ar);

  if (!project) {
    return (
      <main className="min-h-[60vh] bg-[#071321] px-5 py-24 text-white">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold">{t("Project not found", "لم يتم العثور على المشروع")}</h1>
          <Link href={EXHIBITION_HUB_PATH} className="mt-6 inline-flex items-center gap-2 text-[#f06a70] underline underline-offset-4">
            {t("Explore exhibition logistics in Saudi Arabia", "استكشف لوجستيات المعارض في السعودية")}
          </Link>
        </div>
      </main>
    );
  }

  const NextArrow = isRtl ? ArrowLeft : ArrowRight;
  const city = PROJECT_CITY_LABELS[project.city];
  const client = project.clientName && project.clientNamePermission ? project.clientName : project.clientDescription;
  const facts: Array<{ label: ProjectCopy; value: ProjectCopy }> = [
    { label: { en: "Event", ar: "الفعالية" }, value: project.event.name },
    {
      label: { en: "When", ar: "التاريخ" },
      value: project.event.dates ?? { en: String(project.event.year), ar: String(project.event.year) },
    },
    { label: { en: "City", ar: "المدينة" }, value: city },
    { label: { en: "Venue", ar: "الموقع" }, value: project.venue },
    { label: { en: "Client", ar: "العميل" }, value: client },
    { label: { en: "ENVOD's role", ar: "دور إنفود" }, value: project.role },
    { label: { en: "Cargo", ar: "البضائع" }, value: project.cargo },
  ];
  const notes: Array<{ heading: ProjectCopy; body?: ProjectCopy }> = [
    { heading: { en: "Customs and temporary import", ar: "الجمارك والإدخال المؤقت" }, body: project.customsNote },
    { heading: { en: "Delivery and on-site handling", ar: "التسليم والمناولة في الموقع" }, body: project.deliveryNote },
    { heading: { en: "Return shipment or re-export", ar: "شحنة العودة أو إعادة التصدير" }, body: project.returnNote },
  ];

  return (
    <main dir={isRtl ? "rtl" : "ltr"} className="min-h-screen overflow-hidden bg-[#071321] text-[#f4f2ee]">
      <header className="relative border-b border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(213,43,54,.14),transparent_40%)]">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-28 sm:px-8 sm:pb-20 lg:px-12">
          <nav aria-label={t("Breadcrumb", "مسار التنقل")} className="mb-12 flex flex-wrap items-center gap-2 text-xs text-white/50">
            <Link href="/" className="hover:text-white">{t("Home", "الرئيسية")}</Link>
            <span aria-hidden="true">/</span>
            <Link href={EXHIBITION_HUB_PATH} className="hover:text-white">{t("Exhibition logistics", "لوجستيات المعارض")}</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/75">{text(project.event.name)}</span>
          </nav>
          <p className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.25em] text-[#f06a70] ${isRtl ? "flex-row-reverse justify-end" : ""}`}>
            <BadgeCheck aria-hidden="true" className="h-4 w-4" />
            {t("ENVOD KINGDOM · VERIFIED PROJECT REFERENCE", "إنفود كينغدوم · مرجع مشروع موثّق")}
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
            {text(project.title)}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">{text(project.summary)}</p>
          <div className={`mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/65 ${isRtl ? "flex-row-reverse justify-end" : ""}`}>
            <span className="inline-flex items-center gap-2"><MapPin aria-hidden="true" className="h-4 w-4 text-[#f06a70]" />{text(project.venue)} · {text(city)}</span>
            <span className="inline-flex items-center gap-2"><CalendarDays aria-hidden="true" className="h-4 w-4 text-[#f06a70]" />{project.event.dates ? text(project.event.dates) : project.event.year}</span>
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{t("Project overview", "نظرة عامة على المشروع")}</h2>
            {project.overview.map((paragraph, index) => (
              <p key={index} className="mt-5 max-w-3xl text-base leading-8 text-white/75">{text(paragraph)}</p>
            ))}

            {notes.some((note) => note.body) && (
              <div className="mt-12 space-y-10">
                {notes.filter((note) => note.body).map((note) => (
                  <section key={note.heading.en} className="border-t border-white/12 pt-7">
                    <h2 className="text-xl font-bold text-white">{text(note.heading)}</h2>
                    <p className="mt-4 max-w-3xl text-sm leading-8 text-white/65 sm:text-base">{text(note.body!)}</p>
                  </section>
                ))}
              </div>
            )}

            {project.outcomes?.length ? (
              <section className="mt-12 border-t border-white/12 pt-7">
                <h2 className="text-xl font-bold text-white">{t("Documented outcome", "النتيجة الموثّقة")}</h2>
                <ul className="mt-5 space-y-3">
                  {project.outcomes.map((outcome, index) => (
                    <li key={index} className={`flex gap-3 text-sm leading-7 text-white/75 ${isRtl ? "flex-row-reverse text-right" : ""}`}>
                      <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e94b55]" />
                      {text(outcome)}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="h-fit border border-white/10 bg-[#0b1a2a]">
            <h2 className="border-b border-white/10 px-6 py-5 text-sm font-bold uppercase tracking-[.18em] text-[#f06a70]">
              {t("Project facts", "بيانات المشروع")}
            </h2>
            <dl className="divide-y divide-white/10">
              {facts.map((fact) => (
                <div key={fact.label.en} className="px-6 py-4">
                  <dt className="text-[10px] font-bold uppercase tracking-[.18em] text-white/45">{text(fact.label)}</dt>
                  <dd className="mt-1.5 text-sm leading-6 text-white/85">{text(fact.value)}</dd>
                </div>
              ))}
              <div className="px-6 py-4">
                <dt className="text-[10px] font-bold uppercase tracking-[.18em] text-white/45">{t("Services delivered", "الخدمات المنفّذة")}</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-2">
                    {project.services.map((service) => {
                      const label = PROJECT_SERVICE_LABELS[service];
                      return (
                        <li key={service}>
                          {label.href ? (
                            <Link href={label.href} className="inline-block border border-white/15 px-2.5 py-1.5 text-xs text-white/80 hover:border-[#d52b36] hover:text-white">{text(label)}</Link>
                          ) : (
                            <span className="inline-block border border-white/15 px-2.5 py-1.5 text-xs text-white/80">{text(label)}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        {project.images?.length ? (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-white">{t("Project photographs", "صور المشروع")}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.images.map((image) => (
                <figure key={image.src} className="overflow-hidden border border-white/10 bg-[#0b1a2a]">
                  <img
                    src={image.src}
                    width={image.width}
                    height={image.height}
                    alt={text(image.alt)}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] h-auto w-full object-cover"
                  />
                  {image.caption && <figcaption className="px-4 py-3 text-xs leading-5 text-white/60">{text(image.caption)}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {project.testimonial?.permissionConfirmed ? (
          <figure className="mt-16 border-s-2 border-[#d52b36] bg-white/[.03] px-6 py-8 sm:px-10">
            <Quote aria-hidden="true" className="h-6 w-6 text-[#f06a70]" />
            <blockquote className="mt-4 max-w-4xl text-lg leading-8 text-white/85">{text(project.testimonial.quote)}</blockquote>
            <figcaption className="mt-4 text-sm text-white/55">{text(project.testimonial.attribution)}</figcaption>
          </figure>
        ) : null}

        <section className="mt-16 border-y border-white/12 bg-white/[.025] px-5 py-7 sm:px-8">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <BadgeCheck aria-hidden="true" className="h-5 w-5 text-[#f06a70]" />
            {t("How this reference was verified", "كيف تم توثيق هذا المرجع")}
          </h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-white/60">
            {t(
              "This project is published from ENVOD KINGDOM's own records. The details above were checked against:",
              "نُشر هذا المشروع من سجلات إنفود كينغدوم، وتمت مطابقة التفاصيل أعلاه مع:",
            )}{" "}
            {project.evidence.types.map((type) => text(EVIDENCE_TYPE_LABELS[type])).join(t(", ", "، "))}.
            {" "}
            {t(
              "Unless stated above, ENVOD's role was as described and does not imply an official appointment by the event organiser or venue.",
              "ما لم يُذكر خلاف ذلك أعلاه، كان دور إنفود كما هو موصوف، ولا يعني ذلك تعييناً رسمياً من منظّم الفعالية أو الموقع.",
            )}
          </p>
          {project.event.officialUrl && (
            <a href={project.event.officialUrl} target="_blank" rel="noopener noreferrer" className={`mt-4 inline-flex items-center gap-2 text-sm text-white/75 underline decoration-[#d52b36]/70 underline-offset-4 hover:text-white ${isRtl ? "flex-row-reverse" : ""}`}>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#f06a70]" />
              {t("Official event website", "الموقع الرسمي للفعالية")}
            </a>
          )}
        </section>

        <nav aria-label={t("Related exhibition logistics pages", "صفحات لوجستيات المعارض ذات الصلة")} className="mt-16 border-t border-white/15 pt-8">
          <h2 className="text-lg font-bold text-white">{t("Related pages", "صفحات ذات صلة")}</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {[
              { href: EXHIBITION_HUB_PATH, label: { en: "Exhibition logistics in Saudi Arabia", ar: "لوجستيات المعارض في السعودية" } },
              { href: PROJECT_CITY_LINKS[project.city], label: { en: `Exhibition planning in ${city.en}`, ar: `تخطيط المعارض في ${city.ar}` } },
              { href: "/services/exhibition-logistics", label: { en: "Exhibition & event logistics service", ar: "خدمة لوجستيات المعارض والفعاليات" } },
              { href: "/services/ata-carnet", label: { en: "ATA Carnet", ar: "كارنيه ATA" } },
            ]
              .filter((item, index, all) => all.findIndex((other) => other.href === item.href) === index)
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={`inline-flex items-center gap-2 text-sm text-white/70 underline decoration-[#d52b36]/70 underline-offset-4 hover:text-white ${isRtl ? "flex-row-reverse" : ""}`}>
                    {text(item.label)}
                    <NextArrow aria-hidden="true" className="h-3.5 w-3.5 text-[#f06a70]" />
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </article>

      <footer className="border-t border-white/10 bg-[#0b1a2a]">
        <div className={`mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center lg:px-12 ${isRtl ? "md:flex-row-reverse" : ""}`}>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#f06a70]">{t("Planning a similar event?", "هل تخطط لفعالية مشابهة؟")}</p>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/65">
              {t("Share the event, venue, cargo and timing so the scope can be reviewed.", "أرسل بيانات الفعالية والموقع والبضائع والتوقيت لمراجعة النطاق.")}
            </p>
          </div>
          <Link href="/contact?service=exhibition-logistics" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-[#d52b36] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#b9232d]">
            {t("Request an exhibition quote", "اطلب عرض سعر للمعرض")}
            <NextArrow aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </footer>
    </main>
  );
}
