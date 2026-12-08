import type React from "react";

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  className = "mb-14",
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`${
        isCentered ? "max-w-3xl mx-auto text-center" : "max-w-3xl text-left"
      } ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-block text-xs font-bold uppercase tracking-widest mb-3 ${
            isDark ? "text-blue-400" : "text-blue-600"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight ${
          isDark ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
