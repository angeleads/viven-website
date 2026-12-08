import { Landmark, ChartColumnBig, Home } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/design-system/section-header";

export default async function InvestmentSection() {
  const t = await getTranslations("administradorDeFincas.investmentSection");

  const items = [
    {
      icon: <Landmark className="h-6 w-6 text-blue-600" />,
      title: t("items.urbanLand.title"),
      description: t("items.urbanLand.description"),
    },
    {
      icon: <ChartColumnBig className="h-6 w-6 text-blue-600" />,
      title: t("items.realEstateAssets.title"),
      description: t("items.realEstateAssets.description"),
    },
    {
      icon: <Home className="h-6 w-6 text-blue-600" />,
      title: t("items.newDevelopments.title"),
      description: t("items.newDevelopments.description"),
    },
  ];

  return (
    <section
      id="inversiones"
      className="py-20 md:py-24 bg-slate-50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={t("title")} />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              {t("subtitle")}
            </h3>
            <p className="text-slate-600 text-base sm:text-lg mb-8 leading-relaxed">
              {t("description")}
            </p>
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200/60 hover:border-blue-200 transition-colors"
                >
                  <div className="w-11 h-11 shrink-0 bg-blue-50 rounded-xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-base">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="/pictures/comunidad.jpg"
              alt={t("imageAlt")}
              className="rounded-2xl border border-slate-200/80 shadow-xl w-full h-72 sm:h-96 lg:h-[540px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
