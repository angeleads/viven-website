import { Clock, Phone, Smartphone } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function Contact() {
  const t = await getTranslations("comunidades.contact");

  const issues = [
    t("issues.0"),
    t("issues.1"),
    t("issues.2"),
    t("issues.3"),
    t("issues.4"),
    t("issues.5"),
  ];

  return (
    <section className="py-20 md:py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-blue-200 text-xs font-semibold uppercase tracking-wider">
              <Clock className="h-4 w-4 shrink-0" />
              <span>{t("badge")}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {t("titleStart")}
              <br />
              <span className="text-blue-400">{t("titleHighlight")}</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {t("description")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="tel:930267436"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl py-3.5 px-6 shadow-lg shadow-blue-600/25 transition-all"
              >
                <Phone className="h-5 w-5" />
                <span>930 267 436</span>
              </a>

              <a
                href="https://wa.me/34611770959"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl py-3.5 px-6 shadow-lg shadow-emerald-600/20 transition-all"
              >
                <Smartphone className="h-5 w-5" />
                <span>{t("whatsapp")}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {issues.map((issue) => (
              <div
                key={issue}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 text-center border border-white/10 hover:bg-white/10 transition-colors"
              >
                <p className="text-slate-200 text-sm font-medium">{issue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
