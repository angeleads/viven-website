import {
  Building2,
  CircleCheck,
  Hammer,
  House,
  Scale,
  TriangleAlert,
  Wallet,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/design-system/section-header";

export default async function Services() {
  const t = await getTranslations("comunidades.services");

  const serviceCards = [
    {
      icon: <Building2 className="h-6 w-6 text-blue-600" />,
      title: t("cards.communityManagement.title"),
      items: [
        t("cards.communityManagement.items.0"),
        t("cards.communityManagement.items.1"),
        t("cards.communityManagement.items.2"),
        t("cards.communityManagement.items.3"),
        t("cards.communityManagement.items.4"),
        t("cards.communityManagement.items.5"),
      ],
    },
    {
      icon: <House className="h-6 w-6 text-blue-600" />,
      title: t("cards.realEstateManagement.title"),
      items: [
        t("cards.realEstateManagement.items.0"),
        t("cards.realEstateManagement.items.1"),
        t("cards.realEstateManagement.items.2"),
        t("cards.realEstateManagement.items.3"),
        t("cards.realEstateManagement.items.4"),
      ],
    },
    {
      icon: <Hammer className="h-6 w-6 text-blue-600" />,
      title: t("cards.newConstructionServices.title"),
      items: [
        t("cards.newConstructionServices.items.0"),
        t("cards.newConstructionServices.items.1"),
        t("cards.newConstructionServices.items.2"),
        t("cards.newConstructionServices.items.3"),
        t("cards.newConstructionServices.items.4"),
      ],
    },
    {
      icon: <Scale className="h-6 w-6 text-blue-600" />,
      title: t("cards.legalAdvice.title"),
      items: [
        t("cards.legalAdvice.items.0"),
        t("cards.legalAdvice.items.1"),
      ],
    },
    {
      icon: <Wallet className="h-6 w-6 text-blue-600" />,
      title: t("cards.budgetControl.title"),
      items: [
        t("cards.budgetControl.items.0"),
        t("cards.budgetControl.items.1"),
        t("cards.budgetControl.items.2"),
      ],
    },
    {
      icon: <TriangleAlert className="h-6 w-6 text-blue-600" />,
      title: t("cards.incidentControl.title"),
      items: [
        t("cards.incidentControl.items.0"),
        t("cards.incidentControl.items.1"),
        t("cards.incidentControl.items.2"),
      ],
    },
  ];

  return (
    <section id="comunidades-servicios" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
          align="left"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {serviceCards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-5">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">
                {card.title}
              </h3>
              <ul className="space-y-3">
                {card.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CircleCheck className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="text-slate-600 text-sm leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
