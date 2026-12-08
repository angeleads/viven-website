import { useTranslations } from "next-intl";
import { TrendingUp, Shield, Droplets, Eye } from "lucide-react";
import { SectionHeader } from "@/components/design-system/section-header";

export default function ValuesSection() {
  const t = useTranslations("inversion.values");

  const values = [
    {
      icon: TrendingUp,
      title: t("items.profitability.title"),
      desc: t("items.profitability.desc"),
    },
    {
      icon: Shield,
      title: t("items.protection.title"),
      desc: t("items.protection.desc"),
    },
    {
      icon: Droplets,
      title: t("items.liquidity.title"),
      desc: t("items.liquidity.desc"),
    },
    {
      icon: Eye,
      title: t("items.transparency.title"),
      desc: t("items.transparency.desc"),
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow={t("badge")}
          title={t("title")}
          align="left"
          theme="dark"
          className="mb-12"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:border-blue-500/50 hover:bg-white/10 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-600/15 text-blue-400 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <v.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">{v.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
