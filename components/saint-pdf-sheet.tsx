"use client";

import React from "react";
import type { Saint } from "@/lib/content";
import type { SupportedLanguage } from "@/lib/i18n";
import type { StoryFormat } from "@/app/saints/[id]/types";
import { MarkdownRenderer } from "./markdown-renderer";
import { cn } from "@/lib/utils";

export interface SaintPdfSheetProps {
  saint: Saint;
  localized: {
    name: string;
    epithet: string;
    dateOfBirth: string;
    beatifiedDate: string;
    canonisedDate: string;
    feastDate: string;
    location: string;
    patronage: string[];
    attributes: string;
    quote: string;
  };
  story: string;
  language: SupportedLanguage;
  storyFormat: StoryFormat;
  labels: {
    archive: string;
    formatLabel: string;
    dob: string;
    beatified: string;
    canonised: string;
    feastDay: string;
    patronages: string;
    iconography: string;
  };
}

/**
 * Dedicated light-paper A4 editorial sheet rendered exclusively during print/PDF export.
 * Preserves native Unicode shaping for English, Malayalam, and Hindi scripts.
 */
export function SaintPdfSheet({
  saint,
  localized,
  story,
  language,
  labels,
}: SaintPdfSheetProps) {
  const primaryImage = saint.images?.[0];

  return (
    <article
      className={cn(
        "hidden print:block print-sheet bg-white text-[#1f1629] w-full max-w-[210mm] mx-auto",
        language === "ml" && "font-malayalam",
        language === "hi" && "font-hindi"
      )}
    >
      {/* Top Archival Bar */}
      <div className="flex items-center justify-between border-b border-[#d6cfd9] pb-2 mb-5 text-[8.5pt] uppercase tracking-[0.2em] text-[#6b5d78]">
        <span className="font-semibold text-[#9d174d]">{labels.archive}</span>
        <span>
          {saint.era} • {labels.formatLabel}
        </span>
      </div>

      {/* Masthead: Title + Optional Portrait */}
      <header className="print-avoid-break flex items-start justify-between gap-6 border-b border-[#d6cfd9] pb-5 mb-5">
        <div className="flex-1 space-y-2">
          <p className="text-[9pt] uppercase tracking-[0.18em] text-[#9d174d] font-medium">
            {localized.location}
          </p>
          <h1 className="text-3xl font-light uppercase tracking-[0.08em] text-[#1f1629] leading-tight">
            {localized.name}
          </h1>
          {saint.latinName && (
            <p className="text-[10pt] italic text-[#5c4f69]">{saint.latinName}</p>
          )}
          <p className="text-[10.5pt] text-[#3b2d47] leading-relaxed pt-1">
            {localized.epithet}
          </p>
        </div>

        {primaryImage && (
          <div className="w-32 h-40 shrink-0 rounded-lg border border-[#d6cfd9] bg-[#f8f5fa] p-1.5 flex items-center justify-center overflow-hidden">
            {/* Standard img ensures immediate synchronous availability in print/PDF output */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={primaryImage}
              alt={localized.name}
              className="w-full h-full object-contain"
            />
          </div>
        )}
      </header>

      {/* Canonical Milestone Matrix */}
      <section className="print-avoid-break grid grid-cols-4 gap-2.5 mb-5">
        <div className="p-2.5 rounded-lg border border-[#e5deea] bg-[#faf8fc]">
          <div className="text-[7.5pt] uppercase tracking-[0.14em] text-[#6b5d78] mb-1">
            {labels.dob}
          </div>
          <div className="text-[9pt] font-medium text-[#1f1629] leading-snug">
            {localized.dateOfBirth || "—"}
          </div>
        </div>
        <div className="p-2.5 rounded-lg border border-[#e5deea] bg-[#faf8fc]">
          <div className="text-[7.5pt] uppercase tracking-[0.14em] text-[#6b5d78] mb-1">
            {labels.beatified}
          </div>
          <div className="text-[9pt] font-medium text-[#1f1629] leading-snug">
            {localized.beatifiedDate || "—"}
          </div>
        </div>
        <div className="p-2.5 rounded-lg border border-[#e5deea] bg-[#faf8fc]">
          <div className="text-[7.5pt] uppercase tracking-[0.14em] text-[#6b5d78] mb-1">
            {labels.canonised}
          </div>
          <div className="text-[9pt] font-medium text-[#1f1629] leading-snug">
            {localized.canonisedDate || "—"}
          </div>
        </div>
        <div className="p-2.5 rounded-lg border border-[#9d174d]/30 bg-[#fdf2f6]">
          <div className="text-[7.5pt] uppercase tracking-[0.14em] text-[#9d174d] font-semibold mb-1">
            {labels.feastDay}
          </div>
          <div className="text-[9pt] font-semibold text-[#1f1629] leading-snug">
            {localized.feastDate}
          </div>
        </div>
      </section>

      {/* Quote Callout */}
      {localized.quote && (
        <section className="print-avoid-break mb-5 px-4 py-3 rounded-lg border-l-2 border-[#9d174d] bg-[#faf8fc]">
          <p className="text-[10.5pt] italic text-[#1f1629] leading-relaxed">
            “{localized.quote}”
          </p>
          <p className="text-[8.5pt] uppercase tracking-[0.16em] text-[#6b5d78] mt-1">
            — {localized.name}
          </p>
        </section>
      )}

      {/* Patronage & Iconography Strip */}
      {(localized.patronage.length > 0 || localized.attributes) && (
        <section className="print-avoid-break grid grid-cols-2 gap-4 mb-6 pb-4 border-b border-[#e5deea] text-[9pt]">
          {localized.patronage.length > 0 && (
            <div>
              <div className="text-[7.5pt] uppercase tracking-[0.16em] text-[#9d174d] font-semibold mb-1">
                {labels.patronages}
              </div>
              <p className="text-[#2b2135] leading-snug">
                {localized.patronage.join(" • ")}
              </p>
            </div>
          )}
          {localized.attributes && (
            <div>
              <div className="text-[7.5pt] uppercase tracking-[0.16em] text-[#6b5d78] font-semibold mb-1">
                {labels.iconography}
              </div>
              <p className="text-[#2b2135] leading-snug">{localized.attributes}</p>
            </div>
          )}
        </section>
      )}

      {/* Main Chronicle Narrative */}
      <section className="mb-6">
        <MarkdownRenderer content={story} variant="print" />
      </section>

      {/* Sheet Footer */}
      <footer className="print-avoid-break mt-6 pt-3 border-t border-[#d6cfd9] flex items-center justify-between text-[8pt] text-[#6b5d78]">
        <span>{labels.archive} — Christian Hagiography &amp; Chronicles</span>
        <span className="font-mono">/saints/{saint.id}</span>
      </footer>
    </article>
  );
}
