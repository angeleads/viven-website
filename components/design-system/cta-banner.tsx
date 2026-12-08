import type React from "react";

interface CtaBannerProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  actions: React.ReactNode;
}

export function CtaBanner({
  eyebrow,
  title,
  description,
  actions,
}: CtaBannerProps) {
  return (
    <section className="py-20 md:py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {eyebrow && (
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">
              {eyebrow}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-lg text-slate-300 leading-relaxed">
              {description}
            </p>
          )}
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            {actions}
          </div>
        </div>
      </div>
    </section>
  );
}
