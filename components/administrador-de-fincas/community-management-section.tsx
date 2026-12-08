import type React from "react";
import { Link } from "@/i18n/navigation";
import { Scale, Calculator, AlertCircle, Clock, ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function CommunityManagementSection() {
  const t = await getTranslations(
    "administradorDeFincas.communityManagementSection",
  );

  return (
    <section className="py-20 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">
              {t("badge")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
              {t("title")}
            </h2>
            <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed mb-8">
              <p>{t("description1")}</p>
              <p>{t("description2")}</p>
              <p>{t("description3")}</p>
            </div>

            <Link
              href="/servicios/administracion-comunidades"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all"
            >
              {t("cta.moreInfo")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right Column - Services Card & Tagline */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                {t("servicesTitle")}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <ServiceCard
                  icon={<Scale className="h-5 w-5 text-blue-600" />}
                  title={t("cards.legalAdvice.title")}
                  description={t("cards.legalAdvice.description")}
                />
                <ServiceCard
                  icon={<Calculator className="h-5 w-5 text-blue-600" />}
                  title={t("cards.budgetControl.title")}
                  description={t("cards.budgetControl.description")}
                />
                <ServiceCard
                  icon={<AlertCircle className="h-5 w-5 text-blue-600" />}
                  title={t("cards.incidentControl.title")}
                  description={t("cards.incidentControl.description")}
                />
                <ServiceCard
                  icon={<Clock className="h-5 w-5 text-blue-600" />}
                  title={t("cards.customerSupport.title")}
                  description={t("cards.customerSupport.description")}
                />
              </div>
            </div>

            <div className="bg-slate-950 rounded-2xl p-6 text-center border border-slate-800">
              <p className="text-lg sm:text-xl font-bold text-white">
                {t("tagline")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-slate-900 mb-1 text-sm">{title}</h4>
        <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
