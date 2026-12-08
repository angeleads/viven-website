import { Link } from "@/i18n/navigation";
import {
  Building2,
  Home,
  Users,
  Shield,
  Lightbulb,
  Award,
  ArrowRight,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/design-system/section-header";

export default async function BusinessLines() {
  const t = await getTranslations("empresa.businessLines");

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title={t("title")} description={t("description")} />

        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {/* REMAX VIVEN */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-600 p-3 rounded-xl shrink-0">
                  <Home className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {t("remax.title")}
                </h3>
              </div>

              <p className="text-slate-600 mb-6 leading-relaxed">
                {t("remax.description")}
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-50 p-2 rounded-lg mt-0.5 shrink-0">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      {t("remax.features.personalAttention.title")}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {t("remax.features.personalAttention.description")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-blue-50 p-2 rounded-lg mt-0.5 shrink-0">
                    <Award className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      {t("remax.features.globalExperience.title")}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {t("remax.features.globalExperience.description")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <Link
                href="/remax"
                className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
              >
                {t("remax.cta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* VIVEN +Plus */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-red-600 p-3 rounded-xl shrink-0">
                  <Building2 className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  {t("plus.title")}
                </h3>
              </div>

              <p className="text-slate-600 mb-6 leading-relaxed">
                {t("plus.description")}
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-red-50 p-2 rounded-lg mt-0.5 shrink-0">
                    <Shield className="h-4 w-4 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      {t("plus.features.transparentManagement.title")}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {t("plus.features.transparentManagement.description")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-red-50 p-2 rounded-lg mt-0.5 shrink-0">
                    <Lightbulb className="h-4 w-4 text-red-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">
                      {t("plus.features.constantInnovation.title")}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {t("plus.features.constantInnovation.description")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <Link
                href="/servicios/administracion-comunidades"
                className="inline-flex items-center gap-2 text-red-600 font-semibold hover:text-red-700 transition-colors"
              >
                {t("plus.cta")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
