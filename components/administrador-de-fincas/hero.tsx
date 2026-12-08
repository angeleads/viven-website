import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/design-system/page-hero";

export default async function Hero() {
  const t = await getTranslations("administradorDeFincas.hero");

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
      description={t("description")}
      align="left"
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <Link
          href="/contacto"
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-blue-600/25 transition-all"
        >
          {t("cta.contact")}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a
          href="https://vivenvng.administraciononline.taaf.es/#/login"
          className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl border border-white/20 backdrop-blur-md transition-all"
        >
          {t("cta.app")}
        </a>
      </div>
    </PageHero>
  );
}
