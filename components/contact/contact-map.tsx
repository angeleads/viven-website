import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/design-system/section-header";

export default async function ContactMap() {
  const t = await getTranslations("contact.map");

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <SectionHeader title={t("title")} description={t("description")} />

          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="w-full h-[300px] sm:h-[400px] md:h-[450px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3001.013742250933!2d1.7202775!3d41.221471!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a386fbdda9e279%3A0x1beaed70bdc17530!2sCarrer%20de%20Pelegr%C3%AD%20Ballester%2C%2023%2C%2008800%20Vilanova%20i%20la%20Geltr%C3%BA%2C%20Barcelona!5e0!3m2!1sfr!2ses!4v1746291062246!5m2!1ses!2ses"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={t("iframeTitle")}
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-center">
              <h3 className="font-bold text-slate-900 mb-2">
                {t("officeVilanova")}
              </h3>
              <p className="text-slate-600 text-sm">
                Carrer de Pelegrí Ballester, 23, 08800 Vilanova i la Geltrú,
                Barcelona
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-center">
              <h3 className="font-bold text-slate-900 mb-2">
                {t("officeSitges")}
              </h3>
              <p className="text-slate-600 text-sm">
                Passeig de Vilanova, 08870 Sitges, Barcelona
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
