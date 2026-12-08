import {
  Briefcase,
  ListChecks,
  Wrench,
  Scale,
  PieChart,
  Home,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/design-system/section-header";

export default async function ServicesSection() {
  const t = await getTranslations("administradorDeFincas.servicesSection");

  const cards = [
    {
      icon: <Briefcase className="h-6 w-6 text-blue-600" />,
      title: t("cards.professionalExperience.title"),
      description: t("cards.professionalExperience.description"),
    },
    {
      icon: <ListChecks className="h-6 w-6 text-blue-600" />,
      title: t("cards.efficientManagement.title"),
      description: t("cards.efficientManagement.description"),
    },
    {
      icon: <Wrench className="h-6 w-6 text-blue-600" />,
      title: t("cards.comprehensiveMaintenance.title"),
      description: t("cards.comprehensiveMaintenance.description"),
    },
    {
      icon: <Scale className="h-6 w-6 text-blue-600" />,
      title: t("cards.legalAdvice.title"),
      description: t("cards.legalAdvice.description"),
    },
    {
      icon: <PieChart className="h-6 w-6 text-blue-600" />,
      title: t("cards.transparentFinancialManagement.title"),
      description: t("cards.transparentFinancialManagement.description"),
    },
    {
      icon: <Home className="h-6 w-6 text-blue-600" />,
      title: t("cards.communityImprovement.title"),
      description: t("cards.communityImprovement.description"),
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={t("title")} description={t("description")} />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-5">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {card.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
