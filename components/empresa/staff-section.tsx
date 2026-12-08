import type React from "react";
import { Users, Scale, Wrench, Brush, Lightbulb } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/design-system/section-header";

export default async function StaffSection() {
  const t = await getTranslations("empresa.staffSection");

  return (
    <section className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={t("title")} description={t("description")} />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          <StaffCard
            icon={<Users className="h-6 w-6 text-blue-600" />}
            title={t("cards.certifiedManagers.title")}
            description={t("cards.certifiedManagers.description")}
          />
          <StaffCard
            icon={<Scale className="h-6 w-6 text-blue-600" />}
            title={t("cards.lawyers.title")}
            description={t("cards.lawyers.description")}
          />
          <StaffCard
            icon={<Lightbulb className="h-6 w-6 text-blue-600" />}
            title={t("cards.architects.title")}
            description={t("cards.architects.description")}
          />
          <StaffCard
            icon={<Wrench className="h-6 w-6 text-blue-600" />}
            title={t("cards.electriciansPlumbers.title")}
            description={t("cards.electriciansPlumbers.description")}
          />
          <StaffCard
            icon={<Brush className="h-6 w-6 text-blue-600" />}
            title={t("cards.cleaningTeams.title")}
            description={t("cards.cleaningTeams.description")}
          />
        </div>
      </div>
    </section>
  );
}

interface StaffCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function StaffCard({ icon, title, description }: StaffCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 text-center flex flex-col items-center">
      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-base font-bold text-slate-900 mb-2 break-words">
        {title}
      </h3>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}
