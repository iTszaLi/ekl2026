import { Link } from "wouter";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import {
  PROJECT_CITY_LABELS,
  SORTED_EXHIBITION_PROJECTS,
  exhibitionProjectPath,
  type ExhibitionProject,
  type ProjectCity,
} from "@/lib/exhibition-projects";

const CITY_GROUPS: Array<{ id: string; title: { en: string; ar: string }; cities: ProjectCity[] }> = [
  { id: "riyadh", title: { en: "Riyadh", ar: "الرياض" }, cities: ["riyadh"] },
  { id: "jeddah", title: { en: "Jeddah and western region", ar: "جدة والمنطقة الغربية" }, cities: ["jeddah", "makkah", "madinah", "alula"] },
  { id: "eastern-province", title: { en: "Dammam and Eastern Province", ar: "الدمام والمنطقة الشرقية" }, cities: ["dammam", "al-khobar", "dhahran", "jubail"] },
  { id: "other", title: { en: "Other Saudi destinations", ar: "وجهات سعودية أخرى" }, cities: ["other-saudi"] },
];

/**
 * Verified exhibition projects, grouped by region. Renders nothing while no
 * verified project exists, so pages that include it are unchanged until then.
 */
export function ExhibitionProjectPortfolio({ projects = SORTED_EXHIBITION_PROJECTS }: { projects?: readonly ExhibitionProject[] }) {
  const { t, isRtl } = useLanguage();
  if (!projects.length) return null;
  const align = isRtl ? "text-right" : "";
  const row = isRtl ? "flex-row-reverse" : "";
  const groups = CITY_GROUPS.map((group) => ({
    ...group,
    projects: projects.filter((project) => group.cities.includes(project.city)),
  })).filter((group) => group.projects.length);

  return (
    <section id="exhibition-projects" className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 lg:px-14 lg:py-24" data-testid="section-exhibition-projects">
      <div className={`mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end ${row} ${align}`}>
        <div>
          <p className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.28em] text-[#e94b55] ${row}`}>
            <BadgeCheck aria-hidden="true" className="h-4 w-4" />
            {t("VERIFIED PROJECT REFERENCES", "مراجع مشاريع موثّقة")}
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
            {t("Exhibition projects handled by ENVOD in Saudi Arabia", "مشاريع معارض نفذتها إنفود في السعودية")}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-white/55">
          {t(
            "Each reference is published from ENVOD's job records and describes ENVOD's actual role. It does not imply an official appointment unless one is stated.",
            "يُنشر كل مرجع من سجلات عمليات إنفود ويصف دورها الفعلي، ولا يعني تعييناً رسمياً ما لم يُذكر ذلك.",
          )}
        </p>
      </div>
      <div className="space-y-12">
        {groups.map((group) => (
          <div key={group.id} className={align}>
            <h3 className="border-b border-white/10 pb-3 text-lg font-bold text-white">{t(group.title.en, group.title.ar)}</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.projects.map((project) => (
                <Link
                  key={project.slug}
                  href={exhibitionProjectPath(project.slug)}
                  className="group flex min-h-[230px] flex-col border border-white/10 bg-[#0b1a2a] p-6 transition-colors hover:border-[#d52b36]/70"
                  data-testid={`link-exhibition-project-${project.slug}`}
                >
                  <span className={`flex items-center justify-between text-[10px] font-bold uppercase tracking-[.18em] text-[#f06a70] ${row}`}>
                    {project.event.year} · {t(PROJECT_CITY_LABELS[project.city].en, PROJECT_CITY_LABELS[project.city].ar)}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                  <h4 className="mt-6 text-lg font-bold leading-snug text-white">{t(project.event.name.en, project.event.name.ar)}</h4>
                  <p className="mt-1 text-xs text-white/45">{t(project.venue.en, project.venue.ar)}</p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-white/60">{t(project.summary.en, project.summary.ar)}</p>
                  <span className="mt-5 border-t border-white/10 pt-4 text-xs font-semibold text-white/70 group-hover:text-white">
                    {t("Read the project reference", "اقرأ مرجع المشروع")}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
