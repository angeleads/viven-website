import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { CheckCircle, ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/design-system/section-header";

export default async function VivenPlusSection() {
  const t = await getTranslations("empresa.vivenPlusSection");

  return (
    <section className="py-20 md:py-24 bg-slate-50 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("badge")}
          title={t("title")}
          description={t("description")}
        />

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              {t("subtitle")}
            </h3>
            <p className="text-slate-600 mb-8 leading-relaxed">{t("body")}</p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-1" />
                <p className="text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">
                    {t("features.legalAdvice.title")}
                  </span>{" "}
                  {t("features.legalAdvice.text")}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-1" />
                <p className="text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">
                    {t("features.budgetControl.title")}
                  </span>{" "}
                  {t("features.budgetControl.text")}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-1" />
                <p className="text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">
                    {t("features.incidentManagement.title")}
                  </span>{" "}
                  {t("features.incidentManagement.text")}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-1" />
                <p className="text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">
                    {t("features.customerSupport.title")}
                  </span>{" "}
                  {t("features.customerSupport.text")}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/servicios/administracion-comunidades"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all"
              >
                {t("cta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xl">
                <Image
                  src="/pictures/community.jpg"
                  alt={t("imageAlt")}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-blue-600/15 to-red-500/10 -z-10" />
            </div>
          </div>
        </div>

        <div className="mt-16 bg-white border border-slate-200/80 rounded-2xl p-8 text-center shadow-sm">
          <p className="text-lg sm:text-xl font-bold italic text-slate-800">
            {t("quote")}
          </p>
        </div>
      </div>
    </section>
  );
}
