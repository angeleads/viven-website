"use client";

import { useState, useEffect, useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Property } from "@/types/property";
import {
  ArrowRight,
  Building2,
  Award,
  MapPin,
  Bed,
  Bath,
  Maximize,
  Star,
  CheckCircle2,
  PhoneCall,
} from "lucide-react";

const ROTATION_INTERVAL_MS = 2 * 60 * 1000; // 2 minutos

interface HeroProps {
  featuredProperty?: Property | null;
  featuredProperties?: Property[];
  loading?: boolean;
}

// Función para calcular la propiedad con mayor precio
function getMostExpensive(list: Property[]): Property | null {
  if (!Array.isArray(list) || list.length === 0) return null;

  return list.reduce((max, item) => {
    const itemPrice =
      typeof item.price === "number" ? item.price : Number(item.price) || 0;

    const maxPrice =
      max && typeof max.price === "number"
        ? max.price
        : max
          ? Number(max.price) || 0
          : -1;

    return itemPrice > maxPrice ? item : max;
  }, list[0]);
}

// Formateador seguro de precio
function formatPrice(
  price: number | string | undefined,
  locale: string,
  fallbackText: string,
): string {
  if (price === undefined || price === null) return fallbackText;
  if (typeof price === "number") {
    return `${price.toLocaleString(locale)} €`;
  }
  const numeric = Number(price);
  if (!isNaN(numeric) && numeric > 0) {
    return `${numeric.toLocaleString(locale)} €`;
  }
  return String(price);
}

export default function Hero({
  featuredProperty: propProperty,
  featuredProperties: propProperties,
  loading: propLoading,
}: HeroProps) {
  const t = useTranslations("showcase.hero");
  const locale = useLocale();
  const [fetchedProperties, setFetchedProperties] = useState<Property[]>([]);
  const [internalLoading, setInternalLoading] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Si no se pasan propiedades destacadas por props, el Hero las busca en /api/properties
  useEffect(() => {
    if (!propProperty && propProperties === undefined && propLoading === undefined) {
      setInternalLoading(true);
      fetch(`/api/properties?idioma=${encodeURIComponent(locale)}`)
        .then((res) => {
          if (!res.ok) throw new Error("Error fetching properties API");
          return res.json();
        })
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) {
            const getPrice = (item: Property) =>
              typeof item.price === "number" ? item.price : Number(item.price) || 0;
            const featured = data
              .filter(
                (p: Property) =>
                  Number(p.destacado) === 2 || Number(p.destacado) === 1,
              )
              .sort((a: Property, b: Property) => {
                const destDiff =
                  Number(b.destacado || 0) - Number(a.destacado || 0);
                if (destDiff !== 0) return destDiff;
                return getPrice(b) - getPrice(a);
              });

            if (featured.length > 0) {
              setFetchedProperties(featured);
            } else {
              const topProperty = getMostExpensive(data);
              if (topProperty) setFetchedProperties([topProperty]);
            }
          }
        })
        .catch((err) => {
          console.error("Error fetching featured property for Hero:", err);
        })
        .finally(() => {
          setInternalLoading(false);
        });
    }
  }, [propProperty, propProperties, propLoading, locale]);

  const heroProperties = useMemo(() => {
    if (propProperties && propProperties.length > 0) return propProperties;
    if (propProperty) return [propProperty];
    return fetchedProperties;
  }, [propProperties, propProperty, fetchedProperties]);

  useEffect(() => {
    if (heroProperties.length <= 1) {
      setActiveIndex(0);
      return;
    }

    const updateIndex = () => {
      setActiveIndex(
        Math.floor(Date.now() / ROTATION_INTERVAL_MS) % heroProperties.length,
      );
    };

    updateIndex();

    let intervalId: ReturnType<typeof setInterval> | undefined;
    const msUntilNextChange =
      ROTATION_INTERVAL_MS - (Date.now() % ROTATION_INTERVAL_MS);

    const timeoutId = setTimeout(() => {
      updateIndex();
      intervalId = setInterval(updateIndex, ROTATION_INTERVAL_MS);
    }, msUntilNextChange);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [heroProperties.length]);

  // Selección final de la propiedad a renderizar
  const safeIndex =
    heroProperties.length > 0 ? activeIndex % heroProperties.length : 0;
  const activeProperty = heroProperties[safeIndex] || null;
  const isLoading = propLoading !== undefined ? propLoading : internalLoading;
  const shouldShowFeaturedSection = Boolean(activeProperty);

  // Extraer valores formateados
  const title = activeProperty?.title || t("fallback.title");
  const location = activeProperty?.location || t("fallback.location");
  const beds = activeProperty?.beds ?? 0;
  const baths = activeProperty?.baths ?? 0;
  const area = activeProperty?.area ?? 0;
  const formattedPrice = formatPrice(
    activeProperty?.price,
    locale,
    t("fallback.consultPrice"),
  );

  const imageUrl =
    activeProperty?.image ||
    activeProperty?.images?.[0] ||
    "/pictures/venta-backround.png";

  const propertyLink = activeProperty?.id
    ? `/propiedades/${activeProperty.id}`
    : "/venta";

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 py-20 lg:py-28">
      {/* Fondo con capas de gradiente y contraste */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage: "url('/pictures/showcase-hero-background.png')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-blue-950/80 z-10" />
        <div className="absolute inset-0 bg-black/40 z-10" />
      </div>

      {/* Resplandores ambientales */}
      <div className="absolute -top-24 -right-24 w-[30rem] h-[30rem] bg-blue-600/25 rounded-full blur-3xl pointer-events-none z-10" />
      <div className="absolute -bottom-24 -left-24 w-[30rem] h-[30rem] bg-red-600/15 rounded-full blur-3xl pointer-events-none z-10" />

      {/* Grid Principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* COLUMNA IZQUIERDA (7 columnas) */}
          <div
            className={`${shouldShowFeaturedSection ? "lg:col-span-7" : "lg:col-span-12"} space-y-8 text-left mt-4 md:mt-0`}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs md:text-sm font-medium shadow-inner mt-10">
              <span>{t("badge")}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
              {t("titleStart")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
                {t("titleHighlight")}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-200 font-normal leading-relaxed max-w-2xl">
              {t("description")}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                href="/propiedades"
                className="inline-flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base px-8 py-4 rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 transition-all duration-300 group"
              >
                {t("cta.explore")}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-medium text-base px-8 py-4 rounded-xl border border-white/25 backdrop-blur-md hover:-translate-y-0.5 transition-all duration-300"
              >
                {t("cta.sell")}
              </Link>
            </div>

            {/* Métricas */}
            <div className="pt-6 border-t border-white/15 grid md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/20 border border-blue-400/30">
                  <Building2 className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-xl font-bold text-white">+50</p>
                  <p className="text-xs text-slate-300">
                    {t("metrics.properties")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/20 border border-blue-400/30">
                  <MapPin className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-xl font-bold text-white">
                    {t("metrics.region")}
                  </p>
                  <p className="text-xs text-slate-300">
                    {t("metrics.specialists")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/20 border border-blue-400/30">
                  <Award className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-xl font-bold text-white">100%</p>
                  <p className="text-xs text-slate-300">
                    {t("metrics.advised")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMNA DERECHA: Tarjeta de Inmueble Más Caro de la API (5 columnas) */}
          {shouldShowFeaturedSection && (
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              {isLoading ? (
                /* Skeleton mientras carga la API */
                <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-5 shadow-2xl animate-pulse space-y-4">
                  <div className="h-60 w-full bg-white/20 rounded-2xl" />
                  <div className="h-4 w-1/3 bg-white/20 rounded" />
                  <div className="h-6 w-3/4 bg-white/20 rounded" />
                  <div className="h-4 w-1/2 bg-white/20 rounded" />
                  <div className="h-10 w-full bg-white/20 rounded-xl mt-4" />
                </div>
              ) : (
                /* Tarjeta de Inmueble */
                <div className="relative w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-5 shadow-2xl space-y-4">
                  {/* Fotografía principal y Precio */}
                  <div className="relative h-60 w-full rounded-2xl overflow-hidden group bg-slate-900">
                    <img
                      key={activeProperty?.id ?? safeIndex}
                      src={imageUrl}
                      alt={title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "/pictures/venta-backround.png";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                    <span className="absolute top-3 left-3 bg-amber-500/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md border border-white/20 shadow-md flex items-center gap-1">
                      <Star size={12} />
                      {t("card.exclusiveProperty")}
                    </span>

                    <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md px-4 py-1.5 rounded-xl border border-white/20 text-white font-extrabold text-lg shadow-lg">
                      {formattedPrice}
                    </div>
                  </div>

                  {/* Detalles de la Propiedad */}
                  <div className="space-y-3 px-1 text-white">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-sky-300 uppercase tracking-wider">
                        {activeProperty?.operationType ||
                          t("card.defaultOperation")}{" "}
                        · {t("card.referenceShort")}{" "}
                        {activeProperty?.reference ?? "-"}
                      </span>
                      <div className="flex items-center gap-1 text-amber-400 text-xs font-semibold">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{t("card.featured")}</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white line-clamp-1">
                      {title}
                    </h3>

                    <p className="text-xs text-slate-300 flex items-center gap-1 line-clamp-1">
                      <MapPin size={14} className="text-blue-400 shrink-0" />
                      {location}
                    </p>

                    {/* Características */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/10 text-slate-200 text-xs font-medium">
                      {beds > 0 && (
                        <div className="flex items-center gap-1.5">
                          <Bed size={15} className="text-blue-400" />
                          <span>
                            {beds} {t("card.bedsShort")}
                          </span>
                        </div>
                      )}
                      {baths > 0 && (
                        <div className="flex items-center gap-1.5">
                          <Bath size={15} className="text-blue-400" />
                          <span>
                            {baths} {t("card.baths")}
                          </span>
                        </div>
                      )}
                      {area > 0 && (
                        <div className="flex items-center gap-1.5">
                          <Maximize size={15} className="text-blue-400" />
                          <span>{area} m²</span>
                        </div>
                      )}
                    </div>

                    <Link
                      href={propertyLink}
                      className="mt-3 w-full inline-flex items-center justify-center gap-2 bg-blue-600/90 hover:bg-blue-600 text-white font-medium text-sm py-2.5 rounded-xl border border-white/20 transition-all shadow-md"
                    >
                      {t("card.viewFull")}
                    </Link>
                  </div>
                </div>
              )}

              {/* Insignias Flotantes */}
              <div className="hidden lg:flex absolute -top-6 -right-4 bg-slate-900/90 backdrop-blur-xl border border-white/20 rounded-2xl p-3 shadow-xl items-center gap-3 z-30">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="text-xs pr-2">
                  <p className="font-bold text-white">
                    {t("floating.safeTitle")}
                  </p>
                  <p className="text-slate-400">{t("floating.safeSubtitle")}</p>
                </div>
              </div>

              <Link href="/empresa/#team-section">
                <div className="hidden lg:flex absolute -bottom-6 -left-6 bg-slate-900/90 backdrop-blur-xl border border-white/20 rounded-2xl p-3 shadow-xl items-center gap-3 z-30 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 hover:bg-slate-900 hover:border-blue-500/50 hover:shadow-blue-500/10 hover:shadow-2xl cursor-pointer group">
                  <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-500/30">
                    <PhoneCall className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
                  </div>
                  <div className="text-xs pr-2">
                    <p className="font-bold text-white transition-colors group-hover:text-blue-300">
                      {t("floating.fastTitle")}
                    </p>
                    <p className="text-slate-400">
                      {t("floating.fastSubtitle")}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none z-20" />
    </section>
  );
}
