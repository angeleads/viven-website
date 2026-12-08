import { Leaf, Heart, Zap } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/design-system/section-header";

export default async function ValuesSection() {
  const t = await getTranslations("empresa.valuesSection");

  const values = [
    {
      icon: <Leaf className="h-6 w-6 text-blue-600" />,
      title: t("cards.environment.title"),
      description: t("cards.environment.description"),
    },
    {
      icon: <Heart className="h-6 w-6 text-blue-600" />,
      title: t("cards.social.title"),
      description: t("cards.social.description"),
    },
    {
      icon: <Zap className="h-6 w-6 text-blue-600" />,
      title: t("cards.innovation.title"),
      description: t("cards.innovation.description"),
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={t("title")} description={t("description")} />

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 text-center"
            >
              <div className="w-14 h-14 bg-blue-50 rounded-xl inline-flex justify-center items-center mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {item.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
