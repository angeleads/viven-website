import { useTranslations } from "next-intl";
import { Check, ArrowRight } from "lucide-react";

export default function AboutSection() {
  const t = useTranslations("inversion.about");

  return (
    <section
      id="nosotros"
      className="py-20 md:py-24 bg-slate-50 overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="relative aspect-[4/3] lg:aspect-[3/4] rounded-2xl overflow-hidden border border-slate-200/80 shadow-xl bg-slate-200">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200"
                alt={t("imageAlt")}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 right-4 lg:-right-6 bg-slate-950 text-white p-6 rounded-2xl shadow-2xl max-w-xs border border-slate-800">
              <div className="text-4xl font-extrabold text-blue-400">
                {t("badgeProfitValue")}
              </div>
              <div className="text-sm text-slate-300 mt-1">
                {t("badgeProfitText")}
              </div>
            </div>
          </div>

          <div>
            <span className="inline-block text-blue-600 text-xs font-bold uppercase tracking-widest mb-3">
              {t("badge")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
              {t("titleStart")}{" "}
              <span className="text-blue-600">{t("titleHighlight")}</span>
            </h2>
            <div className="mt-6 space-y-4 text-slate-600 leading-relaxed text-base">
              <p>
                <strong className="text-slate-900 font-semibold">
                  Viven Capital SL
                </strong>{" "}
                {t("p1Part1")}{" "}
                <strong className="text-slate-900 font-semibold">
                  {t("p1Highlight")}
                </strong>{" "}
                {t("p1Part2")}
              </p>
              <p>
                {t("p2Part1")}{" "}
                <strong className="text-slate-900 font-semibold">
                  {t("p2Highlight")}
                </strong>
              </p>
            </div>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Check size={14} />
                </div>
                <span className="text-sm font-medium text-slate-800">
                  {t("feature1")}
                </span>
              </div>
              <div className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200/80 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Check size={14} />
                </div>
                <span className="text-sm font-medium text-slate-800">
                  {t("feature2")}
                </span>
              </div>
            </div>

            <a
              href="#inversiones"
              className="mt-8 inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
            >
              {t("ctaMore")} <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
