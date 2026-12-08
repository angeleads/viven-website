import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CtaBanner } from "@/components/design-system/cta-banner";

export default function CallToAction() {
  const t = useTranslations("empresa.callToAction");

  return (
    <CtaBanner
      title={t("title")}
      description={t("description")}
      actions={
        <>
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-blue-600/25 transition-all"
          >
            {t("cta.contact")}
          </Link>
          <Link
            href="/servicios"
            className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-xl border border-white/20 backdrop-blur-md transition-all"
          >
            {t("cta.services")}
          </Link>
        </>
      }
    />
  );
}
