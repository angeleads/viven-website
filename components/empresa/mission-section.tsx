import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function MissionSection() {
  const t = await getTranslations("empresa.missionSection");

  return (
    <section className="py-20 md:py-24 bg-white overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-6">
              {t("title")}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 mb-8 leading-relaxed">
              {t("description")}
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-1" />
                <p className="text-slate-700 leading-relaxed">
                  {t("points.point1")}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-1" />
                <p className="text-slate-700 leading-relaxed">
                  {t("points.point2")}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-blue-600 shrink-0 mt-1" />
                <p className="text-slate-700 leading-relaxed">
                  {t("points.point3")}
                </p>
              </div>
            </div>

            <p className="text-lg font-bold text-blue-600">{t("tagline")}</p>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden border border-slate-200/80 shadow-xl">
              <Image
                src="/pictures/deal-house.jpg"
                alt={t("imageAlt")}
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-blue-600/15 to-slate-200/40 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
