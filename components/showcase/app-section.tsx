import { Download } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function AppSection() {
  const t = await getTranslations("showcase.appSection");

  return (
    <section id="app" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 rounded-2xl p-8 sm:p-10 md:p-12 text-white relative overflow-hidden border border-slate-800 shadow-xl">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-600/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 md:flex items-center md:justify-between gap-10">
            <div className="mb-8 md:mb-0 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-4">
                {t("title")}
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
                {t("description")}
              </p>
              <a
                href="https://vivenvng.administraciononline.taaf.es/#/login"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3.5 text-sm sm:text-base rounded-xl shadow-lg shadow-blue-600/25 transition-all"
              >
                <Download className="h-5 w-5" /> {t("cta.download")}
              </a>
            </div>
            <img
              src="/logos/viven-app-logo.png"
              alt={t("imageAlt")}
              className="w-40 sm:w-52 h-auto max-w-full object-contain shrink-0 mx-auto md:mx-0"
              height={200}
              width={200}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
