import { getTranslations } from "next-intl/server";
import { PageHero } from "@/components/design-system/page-hero";

export default async function CompanyHero() {
  const t = await getTranslations("empresa.companyHero");

  return (
    <PageHero
      backgroundImage="/pictures/building-empresa.jpg"
      title={t("title")}
      description={t("description")}
      align="left"
    />
  );
}
