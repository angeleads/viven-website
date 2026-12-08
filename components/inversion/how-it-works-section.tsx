import { useTranslations } from "next-intl";
import { Building2, LineChart, HandCoins } from "lucide-react";
import { SectionHeader } from "@/components/design-system/section-header";

export default function HowItWorksSection() {
  const t = useTranslations("inversion.howItWorks");

  const steps = [
    {
      icon: Building2,
      title: t("steps.step1.title"),
      desc: t("steps.step1.desc"),
    },
    {
      icon: LineChart,
      title: t("steps.step2.title"),
      desc: t("steps.step2.desc"),
    },
    {
      icon: HandCoins,
      title: t("steps.step3.title"),
      desc: t("steps.step3.desc"),
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("badge")}
          title={t("title")}
          description={t("description")}
        />

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="bg-slate-50 border border-slate-200/80 p-8 rounded-2xl hover:border-blue-200 transition-colors"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
                  <s.icon size={24} />
                </div>
                <span className="text-4xl font-black text-slate-200">
                  0{i + 1}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
