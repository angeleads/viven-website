"use client"

import type React from "react"
import { useState } from "react"
import { useTranslations } from "next-intl"
import Image from "next/image"
import { Building2, Globe, Users, Home, Target, Languages, Phone } from "lucide-react"

export default function RemaxStatsSection() {
  const t = useTranslations("showcase.remaxStats")
  const [activeTab, setActiveTab] = useState<"europe" | "global">("europe")

  return (
    <section className="relative py-20 md:py-24 bg-gradient-to-b from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden">
      {/* Background Globe: Scaled up and anchored further down & to the right */}
      <div className="absolute right-[-140px] bottom-[-100px] md:right-[-120px] md:bottom-[-120px] lg:right-[-80px] lg:bottom-[-150px] xl:right-[-130px] xl:bottom-[-10px] w-[450px] h-[450px] md:w-[650px] md:h-[650px] lg:w-[800px] lg:h-[800px] opacity-30 pointer-events-none z-0 select-none transition-all duration-500">
        <Image
          src="/logos/globo-2026-logo.png"
          alt="RE/MAX Globe"
          fill
          className="object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)]"
          sizes="(max-width: 768px) 450px, (max-width: 1024px) 650px, 800px"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="inline-block bg-red-600/90 text-white px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
            {t("quarter")}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">{t("title")}</h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {t("description")}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-xl p-1 bg-white/10 border border-white/15 backdrop-blur-md">
            <button
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === "europe" ? "bg-white text-slate-900 shadow-sm" : "text-slate-200 hover:bg-white/10"
              }`}
              onClick={() => setActiveTab("europe")}
            >
              {t("tabs.europe")}
            </button>
            <button
              className={`px-6 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === "global" ? "bg-white text-slate-900 shadow-sm" : "text-slate-200 hover:bg-white/10"
              }`}
              onClick={() => setActiveTab("global")}
            >
              {t("tabs.global")}
            </button>
          </div>
        </div>

        {/* Europe Stats */}
        <div className={`${activeTab === "europe" ? "block" : "hidden"}`}>
          <div className="flex justify-center items-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl w-full max-w-xl p-5 sm:p-8 border border-white/20">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                <StatItem
                  icon={<Users className="h-8 w-8 text-red-500" />}
                  value="+33.000"
                  label={t("stats.europe.associates")}
                  color="text-red-500"
                />
                <StatItem
                  icon={<Home className="h-8 w-8 text-red-500" />}
                  value="161.299"
                  label={t("stats.europe.propertiesForSale")}
                  color="text-white"
                />
                <StatItem
                  icon={<Users className="h-8 w-8 text-red-500" />}
                  value="+32.000"
                  label={t("stats.europe.agents")}
                  color="text-red-500"
                />
                <StatItem
                  icon={<Home className="h-8 w-8 text-red-500" />}
                  value="25.716"
                  label={t("stats.europe.newPropertiesForSale")}
                  color="text-white"
                />
                <StatItem
                  icon={<Building2 className="h-8 w-8 text-red-500" />}
                  value="+2.400"
                  label={t("stats.europe.offices")}
                  color="text-red-500"
                />
                <StatItem
                  icon={<Target className="h-8 w-8 text-red-500" />}
                  value="+70%"
                  label={t("stats.europe.mobileUsers")}
                  color="text-red-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Global Stats */}
        <div className={`${activeTab === "global" ? "block" : "hidden"}`}>
          <div className="flex justify-center items-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl w-full max-w-xl p-5 sm:p-8 border border-white/20">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-14">
                <StatItem
                  icon={<Home className="h-8 w-8 text-red-500" />}
                  value="663.410"
                  label={t("stats.global.propertiesForSale")}
                  color="text-white"
                />
                <StatItem
                  icon={<Globe className="h-8 w-8 text-red-500" />}
                  value="+110"
                  label={t("stats.global.countriesAndTerritories")}
                  color="text-white"
                />
                <StatItem
                  icon={<Users className="h-8 w-8 text-red-500" />}
                  value="+140.000"
                  label={t("stats.global.agents")}
                  color="text-red-500"
                />
                <StatItem
                  icon={<Languages className="h-8 w-8 text-red-500" />}
                  value="50"
                  label={t("stats.global.languages")}
                  color="text-white"
                />
                <StatItem
                  icon={<Building2 className="h-8 w-8 text-red-500" />}
                  value="+9.000"
                  label={t("stats.global.offices")}
                  color="text-red-500"
                />
                <StatItem
                  icon={<Phone className="h-8 w-8 text-red-500" />}
                  value="+70%"
                  label={t("stats.global.mobileUsers")}
                  color="text-red-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center text-sm text-white/70">
          <p>{t("notes.0")}</p>
          <p>{t("notes.1")}</p>
          <p>{t("notes.2")}</p>
        </div>
      </div>
    </section>
  )
}

interface StatItemProps {
  icon: React.ReactNode
  value: string
  label: string
  color: string
}

function StatItem({ icon, value, label, color }: StatItemProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="mb-3">{icon}</div>
      <div className={`text-xl sm:text-2xl md:text-3xl font-bold mb-1 ${color}`}>{value}</div>
      <div className="text-sm text-white/80">{label}</div>
    </div>
  )
}