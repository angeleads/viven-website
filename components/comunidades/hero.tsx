import { Heart, ShieldCheck, TrendingUp, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { PageHero } from "@/components/design-system/page-hero";

export default async function Hero() {
  const t = await getTranslations("comunidades.hero");

  const highlights = [
    {
      icon: <Heart className="h-6 w-6 text-blue-400" />,
      title: t("cards.closeness.title"),
      text: t("cards.closeness.text"),
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-blue-400" />,
      title: t("cards.transparency.title"),
      text: t("cards.transparency.text"),
    },
    {
      icon: <Users className="h-6 w-6 text-blue-400" />,
      title: t("cards.customized.title"),
      text: t("cards.customized.text"),
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-blue-400" />,
      title: t("cards.technology.title"),
      text: t("cards.technology.text"),
    },
  ];

  return (
    <PageHero
      backgroundImage="/hero-community.jpg"
      title={
        <>
          {t("titleStart")}{" "}
          <span className="text-blue-400">{t("titleHighlight")}</span>
          <br />
          {t("titleEnd")}
        </>
      }
      description={
        <>
          {t("descriptionStart")}{" "}
          <span className="font-semibold text-white">
            {t("descriptionHighlight")}
          </span>
          . {t("descriptionEnd")}
        </>
      }
      rightContent={
        <div className="hidden lg:grid grid-cols-2 gap-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="bg-white/10 backdrop-blur-md border border-white/15 p-5 rounded-2xl"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center mb-3">
                {item.icon}
              </div>
              <p className="text-white font-semibold text-base">{item.title}</p>
              <p className="text-slate-300 text-sm mt-1 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      }
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href="#contactForm"
          className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-blue-600/25 transition-all"
        >
          {t("cta.primary")}
        </a>
        <a
          href="#comunidades-servicios"
          className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl border border-white/20 backdrop-blur-md transition-all"
        >
          {t("cta.secondary")}
        </a>
      </div>
    </PageHero>
  );
}
