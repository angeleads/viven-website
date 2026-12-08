import { getTranslations } from "next-intl/server";
import { Phone, Mail } from "lucide-react";
import { PageHero } from "@/components/design-system/page-hero";

export default async function ContactHero() {
  const t = await getTranslations("contact.hero");

  return (
    <PageHero
      backgroundImage="/pictures/deal-meat.jpg"
      title={t("title")}
      description={t("description")}
      align="center"
    >
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="tel:+34930267436"
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-blue-600/25 transition-all"
        >
          <Phone className="h-5 w-5" />
          {t("callNow")}
        </a>
        <a
          href="#contactForm"
          className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-3.5 rounded-xl border border-white/20 backdrop-blur-md transition-all"
        >
          <Mail className="h-5 w-5" />
          {t("sendMessage")}
        </a>
      </div>
    </PageHero>
  );
}
