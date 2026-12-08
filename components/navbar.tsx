"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Globe, ChevronDown, Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";

const LANGUAGES: { code: AppLocale; labelKey: string }[] = [
  { code: "es", labelKey: "language.es" },
  { code: "en", labelKey: "language.en" },
  { code: "ca", labelKey: "language.ca" },
  { code: "fr", labelKey: "language.fr" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileLangOpen, setIsMobileLangOpen] = useState(false);
  const [selectedMobileHref, setSelectedMobileHref] = useState<string | null>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const currentLanguage =
    LANGUAGES.find((lang) => lang.code === locale) ?? LANGUAGES[0];

  const handleLanguageChange = (nextLocale: AppLocale) => {
    router.replace(pathname, { locale: nextLocale });
    setIsLangOpen(false);
    setIsMobileLangOpen(false);
  };

  const handleMobileLinkSelect = (href: string) => {
    setSelectedMobileHref(href);
    setTimeout(() => {
      setIsMenuOpen(false);
      setIsMobileLangOpen(false);
      setSelectedMobileHref(null);
    }, 160);
  };

  const toggleMobileMenu = () => {
    setIsMenuOpen((prev) => {
      if (prev) setIsMobileLangOpen(false);
      return !prev;
    });
  };

  // Cerrar el dropdown de idioma al hacer clic fuera de él
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        langDropdownRef.current &&
        !langDropdownRef.current.contains(event.target as Node)
      ) {
        setIsLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <Link
              href="/"
              className="flex items-center shrink-0"
              aria-label="Viven Inmobiliaria home"
            >
              <Image
                src="/logos/viven-logo.png"
                alt="Viven Logo"
                width={359}
                height={350}
                className="h-12 sm:h-16 w-auto shrink-0 object-contain"
              />
            </Link>
            <Link
              href="https://www.remax.es/buscador-de-oficinas/barcelona/vilanova-i-la-geltru/todos/remax-viven/"
              className="flex items-center shrink-0"
              aria-label="Viven Plus company page"
            >
              <Image
                src="/logos/logo-viven-remax-black-blue.png"
                alt="Viven Inmobiliaria"
                width={1080}
                height={540}
                className="h-10 sm:h-14 w-auto shrink-0 object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            <NavLink href="/" pathname={pathname}>
              {t("nav.home")}
            </NavLink>
            <NavLink href="/propiedades" pathname={pathname}>
              {t("nav.properties")}
            </NavLink>
            <NavLink href="/administrador-de-fincas" pathname={pathname}>
              {t("nav.propertyManager")}
            </NavLink>
            <NavLink href="/empresa" pathname={pathname}>
              {t("nav.company")}
            </NavLink>
             <NavLink href="/inversion" pathname={pathname}>
              {t("nav.inversion")}
            </NavLink>
            <NavLink href="/contacto" pathname={pathname}>
              {t("nav.contact")}
            </NavLink>

            {/* Selector de Idioma Desktop Estilizado */}
            <div className="relative" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200 bg-gray-50/50 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:border-gray-300 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                aria-expanded={isLangOpen}
              >
                <Globe className="h-4 w-4 text-gray-500" />
                <span className="text-xs font-medium">
                  {t(currentLanguage.labelKey)}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-gray-400 transition-transform duration-200 ${isLangOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-xl bg-white border border-gray-100 shadow-lg py-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  {LANGUAGES.map((lang) => {
                    const isSelected = locale === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-medium transition-colors focus:outline-none ${
                          isSelected
                            ? "bg-blue-50 text-blue-600 font-semibold"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <span>{t(lang.labelKey)}</span>
                        {isSelected && (
                          <Check className="h-3.5 w-3.5 text-blue-600" />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden text-gray-700 p-2 rounded-lg hover:bg-gray-100 shrink-0 transition-transform duration-200 active:scale-90"
            onClick={toggleMobileMenu}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            <span
              className={`block transition-transform duration-300 ease-in-out ${
                isMenuOpen ? "rotate-90" : "rotate-0"
              }`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`lg:hidden grid transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <div className="bg-white border-t border-gray-100 shadow-lg max-h-[calc(100vh-4.5rem)] overflow-y-auto">
            <div
              className={`container mx-auto px-4 py-3 transition-all duration-300 ease-out ${
                isMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
              }`}
            >
              <nav className="flex flex-col space-y-1 py-2">
                <MobileNavLink
                  href="/"
                  pathname={pathname}
                  isSelected={selectedMobileHref === "/"}
                  onClick={() => handleMobileLinkSelect("/")}
                >
                  {t("nav.home")}
                </MobileNavLink>
                <MobileNavLink
                  href="/propiedades"
                  pathname={pathname}
                  isSelected={selectedMobileHref === "/propiedades"}
                  onClick={() => handleMobileLinkSelect("/propiedades")}
                >
                  {t("nav.properties")}
                </MobileNavLink>
                <MobileNavLink
                  href="/administrador-de-fincas"
                  pathname={pathname}
                  isSelected={selectedMobileHref === "/administrador-de-fincas"}
                  onClick={() => handleMobileLinkSelect("/administrador-de-fincas")}
                >
                  {t("nav.propertyManager")}
                </MobileNavLink>
                <MobileNavLink
                  href="/empresa"
                  pathname={pathname}
                  isSelected={selectedMobileHref === "/empresa"}
                  onClick={() => handleMobileLinkSelect("/empresa")}
                >
                  {t("nav.company")}
                </MobileNavLink>
                <MobileNavLink
                  href="/inversion"
                  pathname={pathname}
                  isSelected={selectedMobileHref === "/inversion"}
                  onClick={() => handleMobileLinkSelect("/inversion")}
                >
                  {t("nav.inversion")}
                </MobileNavLink>
                <MobileNavLink
                  href="/contacto"
                  pathname={pathname}
                  isSelected={selectedMobileHref === "/contacto"}
                  onClick={() => handleMobileLinkSelect("/contacto")}
                >
                  {t("nav.contact")}
                </MobileNavLink>

                {/* Selector de Idioma Mobile Dropdown */}
                <div className="pt-3 mt-2 border-t border-gray-100">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">
                    {t("language.label")}
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsMobileLangOpen((prev) => !prev)}
                    aria-expanded={isMobileLangOpen}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/70 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30"
                  >
                    <span className="flex items-center gap-2.5">
                      <Globe className="h-4 w-4 text-gray-500" />
                      <span>{t(currentLanguage.labelKey)}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${
                        isMobileLangOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-200 ease-in-out ${
                      isMobileLangOpen
                        ? "grid-rows-[1fr] opacity-100 mt-2"
                        : "grid-rows-[0fr] opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="rounded-xl border border-gray-100 bg-white shadow-sm py-1 space-y-0.5">
                        {LANGUAGES.map((lang) => {
                          const isSelected = locale === lang.code;
                          return (
                            <button
                              key={lang.code}
                              type="button"
                              onClick={() => {
                                handleLanguageChange(lang.code);
                                setIsMenuOpen(false);
                              }}
                              className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 active:scale-[0.98] focus:outline-none ${
                                isSelected
                                  ? "bg-blue-50 text-blue-600 font-semibold"
                                  : "text-gray-700 hover:bg-gray-50"
                              }`}
                            >
                              <span>{t(lang.labelKey)}</span>
                              {isSelected && (
                                <Check className="h-4 w-4 text-blue-600" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  pathname,
  children,
}: {
  href: string;
  pathname: string;
  children: React.ReactNode;
}) {
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      className={`text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
        isActive
          ? "text-blue-600 font-semibold"
          : "text-gray-700 hover:text-blue-600"
      }`}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({
  href,
  pathname,
  isSelected,
  onClick,
  children,
}: {
  href: string;
  pathname: string;
  isSelected?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      className={`text-sm font-medium flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all duration-200 ease-out active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/30 ${
        isSelected
          ? "bg-blue-100/70 text-blue-700 font-semibold scale-[0.98]"
          : isActive
            ? "bg-blue-50/90 text-blue-600 font-semibold"
            : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
      }`}
      onClick={onClick}
    >
      <span>{children}</span>
      {isActive && (
        <span className="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
      )}
    </Link>
  );
}
