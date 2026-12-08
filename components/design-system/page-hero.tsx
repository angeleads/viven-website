import type React from "react";

interface PageHeroProps {
  backgroundImage: string;
  imageAlt?: string;
  badge?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  children?: React.ReactNode;
  rightContent?: React.ReactNode;
  size?: "default" | "compact";
}

export function PageHero({
  backgroundImage,
  badge,
  title,
  description,
  align = "left",
  children,
  rightContent,
  size = "default",
}: PageHeroProps) {
  const isCentered = align === "center" && !rightContent;
  const paddingClasses =
    size === "compact"
      ? "pt-28 pb-16 md:pt-36 md:pb-20"
      : "pt-32 pb-20 md:pt-40 md:pb-28";

  return (
    <section
      className={`relative text-white ${paddingClasses} overflow-hidden bg-slate-950`}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />

      {/* Unified dark-slate & brand-blue editorial overlay + black darkening layer */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/92 via-slate-950/80 to-blue-950/75" />
      <div className="absolute inset-0 z-10 bg-black/40 pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/50 pointer-events-none" />

      {/* Subtle ambient glows */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none z-10" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {rightContent ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-left">
              {badge && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-200 text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-md">
                  {badge}
                </div>
              )}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                {title}
              </h1>
              {description && (
                <p className="mt-6 text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
                  {description}
                </p>
              )}
              {children && <div className="mt-8">{children}</div>}
            </div>
            <div className="lg:col-span-5">{rightContent}</div>
          </div>
        ) : (
          <div
            className={
              isCentered
                ? "max-w-4xl mx-auto text-center"
                : "max-w-3xl text-left"
            }
          >
            {badge && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-200 text-xs font-semibold uppercase tracking-wider mb-6 backdrop-blur-md">
                {badge}
              </div>
            )}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              {title}
            </h1>
            {description && (
              <p
                className={`mt-6 text-lg sm:text-xl text-slate-200 leading-relaxed ${
                  isCentered ? "max-w-2xl mx-auto" : "max-w-2xl"
                }`}
              >
                {description}
              </p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
