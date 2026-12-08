import { useTranslations } from "next-intl";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/design-system/page-hero";

export default function HeroSection() {
  const t = useTranslations("inversion.hero");

  return (
    <PageHero
      backgroundImage="/pictures/inversion-hero.jpg"
      badge={
        <>
          <ShieldCheck size={14} /> {t("badge")}
        </>
      }
      title={
        <>
          {t("titleStart")}{" "}
          <span className="text-blue-400">{t("titleHighlight")}</span>
        </>
      }
      description={t("description")}
      align="left"
    >
      <div className="flex flex-wrap gap-4">
        <a
          href="#inversiones"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-blue-600/25"
        >
          {t("ctaProducts")} <ArrowRight size={18} />
        </a>
        <a
          href="#contacto"
          className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl border border-white/20 transition-all backdrop-blur-md"
        >
          {t("ctaInvest")}
        </a>
      </div>

      <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-2xl">
        <div>
          <div className="text-3xl sm:text-4xl font-extrabold text-blue-400">
            {t("stats.stat1Value")}
          </div>
          <div className="text-xs uppercase tracking-wider text-slate-300 mt-1">
            {t("stats.stat1Label")}
          </div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-extrabold text-blue-400">
            {t("stats.stat2Value")}
          </div>
          <div className="text-xs uppercase tracking-wider text-slate-300 mt-1">
            {t("stats.stat2Label")}
          </div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-extrabold text-blue-400">
            {t("stats.stat3Value")}
          </div>
          <div className="text-xs uppercase tracking-wider text-slate-300 mt-1">
            {t("stats.stat3Label")}
          </div>
        </div>
      </div>
    </PageHero>
  );
}
