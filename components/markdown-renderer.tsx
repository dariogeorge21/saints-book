"use client";
/* eslint-disable @typescript-eslint/no-unused-vars */

import React, { memo } from "react";
import ReactMarkdown, { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

const REMARK_PLUGINS = [remarkGfm];

const MARKDOWN_COMPONENTS: Components = {
  h1: ({ node: _node, ...props }) => (
    <h1
      className="text-2xl sm:text-3xl font-[200] uppercase tracking-[0.14em] text-[#F8F6FA] border-b border-[rgba(194,189,206,0.15)] pb-4 mt-8 mb-6 first:mt-0"
      {...props}
    />
  ),
  h2: ({ node: _node, ...props }) => (
    <h2
      className="text-xl sm:text-2xl font-[200] uppercase tracking-[0.12em] text-[#F8F6FA] mt-10 mb-4 flex items-center gap-2.5 before:content-[''] before:inline-block before:w-1.5 before:h-5 before:bg-[#FF2477] before:rounded-full"
      {...props}
    />
  ),
  h3: ({ node: _node, ...props }) => (
    <h3
      className="text-base sm:text-lg font-[300] tracking-wide text-[#FF2477] mt-8 mb-3"
      {...props}
    />
  ),
  p: ({ node: _node, ...props }) => (
    <p
      className="font-[300] tracking-wide mb-6 transition-colors hover:text-[#F8F6FA]"
      {...props}
    />
  ),
  strong: ({ node: _node, ...props }) => (
    <strong
      className="font-[600] text-[#F8F6FA] tracking-normal"
      {...props}
    />
  ),
  em: ({ node: _node, ...props }) => (
    <em className="italic text-[#F8F6FA]/90" {...props} />
  ),
  blockquote: ({ node: _node, ...props }) => (
    <blockquote
      className="my-6 p-4 sm:p-6 rounded-xl bg-[#352741]/50 border-l-2 border-[#FF2477] border-y border-r border-[rgba(194,189,206,0.12)] italic font-[200] text-[#F8F6FA]"
      {...props}
    />
  ),
  ul: ({ node: _node, ...props }) => (
    <ul
      className="list-disc pl-5 sm:pl-6 space-y-2 mb-6 font-[300] text-[#C2BDCE] marker:text-[#FF2477]"
      {...props}
    />
  ),
  ol: ({ node: _node, ...props }) => (
    <ol
      className="list-decimal pl-5 sm:pl-6 space-y-2 mb-6 font-[300] text-[#C2BDCE] marker:text-[#FF2477]"
      {...props}
    />
  ),
  li: ({ node: _node, ...props }) => <li className="pl-1" {...props} />,
  table: ({ node: _node, ...props }) => (
    <div className="my-8 overflow-x-auto max-w-full rounded-xl border border-[rgba(194,189,206,0.15)] bg-[#352741]/40 shadow-inner">
      <table className="w-full min-w-[480px] sm:min-w-full text-left text-xs sm:text-sm font-[300]" {...props} />
    </div>
  ),
  thead: ({ node: _node, ...props }) => (
    <thead
      className="border-b border-[rgba(194,189,206,0.15)] bg-[#31233b] text-xs font-[200] uppercase tracking-wider text-[#FF2477]"
      {...props}
    />
  ),
  th: ({ node: _node, ...props }) => (
    <th className="px-3 sm:px-5 py-2.5 sm:py-3 font-[300]" {...props} />
  ),
  td: ({ node: _node, ...props }) => (
    <td
      className="px-3 sm:px-5 py-2.5 sm:py-3 border-t border-[rgba(194,189,206,0.08)] text-[#C2BDCE]"
      {...props}
    />
  ),
  hr: ({ node: _node, ...props }) => (
    <hr
      className="my-8 border-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(194,189,206,0.2)] to-transparent"
      {...props}
    />
  ),
  a: ({ node: _node, ...props }) => (
    <a
      className="text-[#FF2477] underline underline-offset-4 decoration-[#FF2477]/40 hover:text-white hover:decoration-[#FF2477] transition-colors"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
};

const PRINT_MARKDOWN_COMPONENTS: Components = {
  h1: ({ node: _node, ...props }) => (
    <h1
      className="text-xl font-semibold uppercase tracking-[0.1em] text-[#1f1629] border-b border-[#d6cfd9] pb-2 mt-6 mb-3 first:mt-0"
      {...props}
    />
  ),
  h2: ({ node: _node, ...props }) => (
    <h2
      className="text-base font-semibold uppercase tracking-[0.08em] text-[#1f1629] mt-5 mb-2.5 flex items-center gap-2 before:content-[''] before:inline-block before:w-1 before:h-4 before:bg-[#9d174d] before:rounded-full"
      {...props}
    />
  ),
  h3: ({ node: _node, ...props }) => (
    <h3
      className="text-sm font-semibold tracking-wide text-[#9d174d] mt-4 mb-1.5"
      {...props}
    />
  ),
  p: ({ node: _node, ...props }) => (
    <p
      className="text-[10.5pt] leading-[1.68] font-normal text-[#2b2135] mb-3"
      {...props}
    />
  ),
  strong: ({ node: _node, ...props }) => (
    <strong className="font-semibold text-[#1f1629]" {...props} />
  ),
  em: ({ node: _node, ...props }) => (
    <em className="italic text-[#3b2d47]" {...props} />
  ),
  blockquote: ({ node: _node, ...props }) => (
    <blockquote
      className="my-4 p-3 rounded-lg bg-[#f8f5fa] border-l-2 border-[#9d174d] border-y border-r border-[#e5deea] italic text-[10pt] leading-[1.6] text-[#2b2135]"
      {...props}
    />
  ),
  ul: ({ node: _node, ...props }) => (
    <ul
      className="list-disc pl-5 space-y-1.5 mb-3 text-[10.5pt] leading-[1.6] text-[#2b2135] marker:text-[#9d174d]"
      {...props}
    />
  ),
  ol: ({ node: _node, ...props }) => (
    <ol
      className="list-decimal pl-5 space-y-1.5 mb-3 text-[10.5pt] leading-[1.6] text-[#2b2135] marker:text-[#9d174d]"
      {...props}
    />
  ),
  li: ({ node: _node, ...props }) => <li className="pl-1" {...props} />,
  table: ({ node: _node, ...props }) => (
    <div className="my-4 rounded-lg border border-[#d6cfd9] overflow-hidden">
      <table className="w-full text-left text-[9.5pt]" {...props} />
    </div>
  ),
  thead: ({ node: _node, ...props }) => (
    <thead
      className="border-b border-[#d6cfd9] bg-[#f4eff7] text-[8.5pt] font-semibold uppercase tracking-wider text-[#9d174d]"
      {...props}
    />
  ),
  th: ({ node: _node, ...props }) => (
    <th className="px-3 py-2 font-semibold" {...props} />
  ),
  td: ({ node: _node, ...props }) => (
    <td
      className="px-3 py-2 border-t border-[#e5deea] text-[#2b2135]"
      {...props}
    />
  ),
  hr: ({ node: _node, ...props }) => (
    <hr className="my-4 border-0 h-[1px] bg-[#e5deea]" {...props} />
  ),
  a: ({ node: _node, ...props }) => (
    <a className="text-[#9d174d] underline underline-offset-2" {...props} />
  ),
};

export interface MarkdownRendererProps {
  content: string;
  className?: string;
  fontSize?: "sm" | "md" | "lg";
  variant?: "default" | "print";
}

export const MarkdownRenderer = memo(function MarkdownRenderer({
  content,
  className,
  fontSize = "md",
  variant = "default",
}: MarkdownRendererProps) {
  if (!content || !content.trim()) {
    return null;
  }

  const isPrint = variant === "print";

  return (
    <div
      className={cn(
        isPrint
          ? "markdown-chronicle-print space-y-3 text-[#2b2135]"
          : cn("markdown-chronicle space-y-6 text-[#C2BDCE]", `reader-font-${fontSize}`),
        className
      )}
    >
      <ReactMarkdown
        remarkPlugins={REMARK_PLUGINS}
        components={isPrint ? PRINT_MARKDOWN_COMPONENTS : MARKDOWN_COMPONENTS}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
});
