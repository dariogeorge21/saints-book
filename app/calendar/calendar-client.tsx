"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import type { Saint } from "@/lib/content";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useLanguage } from "@/lib/language-context";
import { Search, ArrowRight, ArrowLeft, Calendar as CalendarIcon } from "lucide-react";
import { FilterDropdown } from "@/components/filter-dropdown";
import { cn } from "@/lib/utils";

// Month numerical mapping for upcoming calculation
const MONTH_INDEX: Record<string, number> = {
  january: 0,
  february: 1,
  march: 2,
  april: 3,
  may: 4,
  june: 5,
  july: 6,
  august: 7,
  september: 8,
  october: 9,
  november: 10,
  december: 11,
};

function parseFeastDate(feastDateStr: string): { month: number; day: number } | null {
  const parts = feastDateStr.trim().split(" ");
  if (parts.length < 2) return null;
  const monthName = parts[0].toLowerCase();
  const day = parseInt(parts[1], 10);
  if (MONTH_INDEX[monthName] !== undefined && !isNaN(day)) {
    return { month: MONTH_INDEX[monthName], day };
  }
  return null;
}

export function CalendarClient({ saints }: { saints: Saint[] }) {
  const { t, getSaintContent, isTransitioning, language } = useLanguage();
  const [search, setSearch] = useState("");
  const [selectedMonth, setSelectedMonth] = useState<string>("ALL");
  const [upcomingSaint, setUpcomingSaint] = useState<Saint>(saints[0]);

  const months = [
    "ALL",
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  // Determine the most upcoming feast day relative to the user's current date
  useEffect(() => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentDay = today.getDate();

    let closestSaint = saints[0];
    let minDaysDiff = Infinity;

    for (const saint of saints) {
      const parsed = parseFeastDate(saint.feastDate);
      if (!parsed) continue;

      let feastYear = today.getFullYear();
      if (
        parsed.month < currentMonth ||
        (parsed.month === currentMonth && parsed.day < currentDay)
      ) {
        feastYear += 1;
      }

      const feastDateObj = new Date(feastYear, parsed.month, parsed.day);
      const diffMs = feastDateObj.getTime() - today.getTime();
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

      if (diffDays >= 0 && diffDays < minDaysDiff) {
        minDaysDiff = diffDays;
        closestSaint = saint;
      }
    }

    setUpcomingSaint(closestSaint);
  }, [saints]);

  const filteredSaints = useMemo(() => {
    return saints.filter((s) => {
      const matchesMonth = selectedMonth === "ALL" || s.feastMonth === selectedMonth;
      const q = search.toLowerCase().trim();
      if (q === "") return matchesMonth;

      const loc = getSaintContent(s);
      const matchesSearch =
        s.name.toLowerCase().includes(q) ||
        loc.name.toLowerCase().includes(q) ||
        s.feastDate.toLowerCase().includes(q) ||
        loc.feastDate.toLowerCase().includes(q) ||
        s.patronage.some((p) => p.toLowerCase().includes(q)) ||
        loc.patronage.some((p) => p.toLowerCase().includes(q)) ||
        s.location.toLowerCase().includes(q) ||
        loc.location.toLowerCase().includes(q);
      return matchesMonth && matchesSearch;
    });
  }, [saints, search, selectedMonth, getSaintContent]);

  const localizedUpcoming = getSaintContent(upcomingSaint);

  return (
    <div
      className={cn(
        "min-h-screen flex flex-col bg-[#3B2D47] text-[#C2BDCE] selection:bg-[#FF2477] selection:text-white",
        language === "ml" && "font-malayalam",
        language === "hi" && "font-hindi"
      )}
    >
      <Navbar />

      <main className="flex-1 py-8 sm:py-16">
        <div
          className={cn(
            "max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 space-y-10 sm:space-y-12 transition-all duration-300",
            isTransitioning && "lang-switch-active"
          )}
        >
          {/* Breadcrumb Navigation */}
          <div className="flex items-center justify-between border-b border-[rgba(194,189,206,0.1)] pb-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase font-[200] tracking-[0.2em] sm:tracking-[0.25em] text-[#C2BDCE] hover:text-[#FF2477] transition-colors group cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5] group-hover:-translate-x-1 transition-transform" />
              <span>{t("allSaints.backHome")}</span>
            </Link>

            <span className="text-[10px] font-mono tracking-wider sm:tracking-widest text-[#FF2477] uppercase px-2.5 sm:px-3 py-1 rounded-full bg-[#FF2477]/10 border border-[#FF2477]/30">
              {t("calendar.liturgicalDays")}
            </span>
          </div>

          {/* Page Masthead */}
          <header className="space-y-2 sm:space-y-3">
            <span className="text-xs font-[200] tracking-[0.2em] sm:tracking-[0.3em] uppercase text-[#FF2477]">
              {t("calendar.badge")}
            </span>
            <h1 className="text-2xl xs:text-3xl sm:text-5xl font-[100] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#F8F6FA]">
              {t("calendar.title")}
            </h1>
            <p className="text-sm sm:text-base font-[200] text-[#C2BDCE] max-w-xl leading-relaxed tracking-wide">
              {t("calendar.lead")}
            </p>
          </header>

          {/* UPCOMING FEAST BANNER */}
          {upcomingSaint && (
            <div className="p-4 sm:p-8 rounded-2xl bg-[#433352]/80 border border-[#FF2477]/40 shadow-[0_15px_40px_rgba(0,0,0,0.3)] space-y-4">
              <div className="flex items-center justify-between text-xs font-[200] tracking-[0.18em] sm:tracking-[0.25em] uppercase">
                <span className="text-[#FF2477] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF2477]" />
                  {t("calendar.upcoming")}
                </span>
                <span className="text-white font-mono text-[11px] bg-[#31233b] px-2.5 py-0.5 rounded border border-[rgba(194,189,206,0.15)]">
                  {localizedUpcoming.feastDate}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <div className="space-y-1 min-w-0">
                  <h2 className="text-xl sm:text-3xl font-[100] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#F8F6FA]">
                    {localizedUpcoming.name}
                  </h2>
                  <p className="text-xs font-[200] text-[#C2BDCE] tracking-wider truncate">
                    {localizedUpcoming.epithet} • {localizedUpcoming.patronage[0]}
                  </p>
                </div>

                <Link
                  href={`/saints/${upcomingSaint.id}`}
                  className="px-5 sm:px-6 py-2.5 rounded-lg bg-[#FF2477] hover:bg-[#ff3f8b] text-white text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] font-[200] transition-all flex items-center justify-center gap-2 shrink-0 group shadow-[0_0_15px_rgba(255,36,119,0.3)] cursor-pointer"
                >
                  <span>{t("gallery.readChronicle")}</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          )}

          {/* Search & Month Filter Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 py-4 border-y border-[rgba(194,189,206,0.1)]">
            {/* Month Filter Dropdown with Full Localization */}
            <div className="flex items-center gap-3">
              <FilterDropdown
                label={t("calendar.month") || "Month"}
                value={selectedMonth}
                onChange={setSelectedMonth}
                icon={CalendarIcon}
                options={months.map((m) => ({
                  value: m,
                  label: t(`month.${m}`),
                }))}
              />
              {selectedMonth !== "ALL" && (
                <button
                  type="button"
                  onClick={() => setSelectedMonth("ALL")}
                  className="text-[10px] uppercase font-mono tracking-widest text-[#FF2477] hover:underline cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Search Input */}
            <div className="w-full sm:w-72 relative">
              <Search className="w-4 h-4 stroke-[1.5] absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C2BDCE]/60" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("calendar.search")}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#33253e] border border-[rgba(194,189,206,0.15)] focus:border-[#FF2477] focus:outline-none text-xs font-[200] tracking-wide text-[#F8F6FA] placeholder-[#C2BDCE]/50 transition-colors"
              />
            </div>
          </div>

          {/* Clean Feast Register List */}
          <div className="space-y-3">
            {filteredSaints.map((saint) => {
              const localized = getSaintContent(saint);
              return (
                <Link
                  key={saint.id}
                  href={`/saints/${saint.id}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between p-3.5 sm:p-5 rounded-xl bg-[#433352]/40 hover:bg-[#433352] border border-[rgba(194,189,206,0.12)] hover:border-[#FF2477]/40 transition-all gap-3 sm:gap-4 cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0 flex-1">
                    {/* Feast Date Pill */}
                    <div className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#30233b] border border-[#FF2477]/30 text-[#FF2477] font-mono text-xs tracking-wider text-center shrink-0 min-w-[85px] sm:min-w-[100px]">
                      {localized.feastDate}
                    </div>

                    {/* Saint Info */}
                    <div className="space-y-0.5 min-w-0 flex-1">
                      <h3 className="text-base sm:text-lg font-[200] uppercase tracking-[0.14em] text-[#F8F6FA] group-hover:text-white transition-colors truncate">
                        {localized.name}
                      </h3>
                      <p className="text-xs font-[200] text-[#C2BDCE]/70 tracking-wide line-clamp-1">
                        {localized.epithet} • {localized.patronage.slice(0, 2).join(", ")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 text-xs font-[200] border-t sm:border-t-0 border-[rgba(194,189,206,0.08)] pt-2 sm:pt-0 shrink-0">
                    <span className="text-[11px] font-mono text-[#C2BDCE]/60">
                      {t("calendar.born")} {localized.dateOfBirth}
                    </span>
                    <span className="text-[#FF2477] uppercase tracking-[0.16em] sm:tracking-[0.2em] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>{t("calendar.read")}</span>
                      <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
