import { getTranslations } from "next-intl/server";

export default async function Percentages() {
  const t = await getTranslations("comunidades.percentages");

  const stats = [
    { value: "99,9%", label: t("resolvedIncidents") },
    { value: "99,9%", label: t("satisfiedClients") },
    { value: "99,9%", label: t("successfulContracts") },
  ];

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm text-center"
            >
              <p className="font-extrabold text-blue-600 text-4xl tracking-tight">
                {stat.value}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
