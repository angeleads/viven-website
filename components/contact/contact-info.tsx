import type React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function ContactInfo() {
  const t = await getTranslations("contact.info");

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <ContactCard
              icon={<Phone className="h-6 w-6 text-blue-600" />}
              title={t("callUs")}
              content={
                <a
                  href="tel:+34930267436"
                  className="text-slate-600 hover:text-blue-600 transition-colors font-medium"
                >
                  +34 930 267 436
                </a>
              }
            />

            <ContactCard
              icon={<Mail className="h-6 w-6 text-blue-600" />}
              title={t("writeUs")}
              content={
                <a
                  href="mailto:hola@viven.es"
                  className="text-slate-600 hover:text-blue-600 transition-colors font-medium"
                >
                  hola@viven.es
                </a>
              }
            />

            <ContactCard
              icon={<MapPin className="h-6 w-6 text-blue-600" />}
              title={t("visitUs")}
              content={
                <p className="text-slate-600 text-sm leading-relaxed">
                  Carrer de Pelegrí Ballester, 23,
                  <br />
                  08800 Vilanova i la Geltrú, Barcelona
                </p>
              }
            />

            <ContactCard
              icon={<Clock className="h-6 w-6 text-blue-600" />}
              title={t("schedule")}
              content={
                <p className="text-slate-600 text-sm leading-relaxed">
                  {t("scheduleValue")}
                </p>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}

interface ContactCardProps {
  icon: React.ReactNode;
  title: string;
  content: React.ReactNode;
}

function ContactCard({ icon, title, content }: ContactCardProps) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300">
      <div className="flex flex-col items-center text-center">
        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
          {icon}
        </div>
        <h3 className="text-base font-bold text-slate-900 mb-2">{title}</h3>
        <div>{content}</div>
      </div>
    </div>
  );
}
