import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/design-system/section-header";

export default async function StatsSection() {
  const t = await getTranslations("empresa.statsSection");

  return (
    <section className="py-20 md:py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          title={t("title")}
          description={t("description")}
          theme="dark"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatCard percentage="99%" title={t("stats.resolvedIncidents")} />
          <StatCard percentage="99%" title={t("stats.satisfiedClients")} />
          <StatCard percentage="99%" title={t("stats.successfulContracts")} />
        </div>
      </div>
    </section>
  );
}

interface StatCardProps {
  percentage: string;
  title: string;
}

function StatCard({ percentage, title }: StatCardProps) {
  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/10 hover:bg-white/10 transition-colors duration-300">
      <div className="relative mb-4">
        <svg className="w-32 h-32 mx-auto" viewBox="0 0 100 100">
          <circle
            className="text-slate-800"
            strokeWidth="8"
            stroke="currentColor"
            fill="transparent"
            r="42"
            cx="50"
            cy="50"
          />
          <circle
            className="text-blue-400"
            strokeWidth="8"
            strokeDasharray="264, 266"
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="42"
            cx="50"
            cy="50"
          />
        </svg>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="text-3xl font-extrabold text-white">
            {percentage}
          </span>
        </div>
      </div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
    </div>
  );
}
