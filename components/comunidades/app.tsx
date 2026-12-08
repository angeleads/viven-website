import { CircleCheck } from "lucide-react";
import { getTranslations } from "next-intl/server";

export default async function App() {
  const t = await getTranslations("comunidades.app");

  const features = [
    t("features.0"),
    t("features.1"),
    t("features.2"),
    t("features.3"),
    t("features.4"),
    t("features.5"),
  ];

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="flex justify-center">
            <img
              src="/phone.png"
              alt="App de Viven"
              className="w-full max-w-md max-h-[460px] h-auto object-contain"
            />
          </div>

          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">
              {t("eyebrow")}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
              {t("title")}
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
              {t("description")}
            </p>

            <ul className="space-y-3.5">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CircleCheck className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <span className="text-slate-700 text-sm sm:text-base leading-relaxed">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
