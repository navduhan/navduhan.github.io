"use client";

import { useState } from "react";
import Link from "next/link";

export default function BlogClient({ articles }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const categories = [
    { id: "all", label: `All (${articles.length})` },
    {
      id: "Viral Genomics",
      label: `Viral Genomics (${articles.filter((a) => a.category === "Viral Genomics").length})`,
    },
    {
      id: "Pipelines & HPC",
      label: `Pipelines & HPC (${articles.filter((a) => a.category === "Pipelines & HPC").length})`,
    },
    {
      id: "Machine Learning & AI",
      label: `Machine Learning (${articles.filter((a) => a.category === "Machine Learning & AI").length})`,
    },
    {
      id: "Transcriptomics",
      label: `Transcriptomics (${articles.filter((a) => a.category === "Transcriptomics").length})`,
    },
  ];

  const filtered = articles.filter((a) => {
    const matchesCat = filter === "all" || a.category === filter;
    const q = search.toLowerCase();
    const matchesSearch =
      !search ||
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q) ||
      (a.tags && a.tags.some((t) => t.toLowerCase().includes(q)));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row gap-3 justify-between items-stretch md:items-center">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`px-3 py-1.5 rounded-[5px] text-[13px] font-medium transition-colors cursor-pointer ${
                filter === cat.id
                  ? "bg-[#2980B9] text-white"
                  : "bg-white text-[#334155] border border-[#CBD5E1] hover:bg-[#F8FAFC]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Filter notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-64 px-3 py-1.5 text-[13px] rounded-[5px] border border-[#CBD5E1] bg-white text-[#0F172A] placeholder:text-[#64748B]"
        />
      </div>

      {/* Notes List */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((article) => (
          <div
            key={article.slug}
            className="academic-card p-5 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="mono-pill">{article.category}</span>
                <span className="text-[12px] font-mono text-[#475569]">
                  {article.date} &middot; {article.readTime}
                </span>
              </div>

              <h2 className="text-[16.5px] font-bold text-[#0F172A] leading-snug">
                <Link
                  href={`/blog/${article.slug}/`}
                  className="hover:text-[#2980B9] transition-colors text-decoration-none text-current"
                >
                  {article.title}
                </Link>
              </h2>

              <p className="text-[14px] text-[#334155] leading-relaxed">
                {article.summary}
              </p>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-[13px]">
              <div className="flex flex-wrap gap-1.5">
                {article.tags.slice(0, 3).map((t) => (
                  <span key={t} className="mono-pill">
                    {t}
                  </span>
                ))}
              </div>
              <Link href={`/blog/${article.slug}/`} className="academic-link shrink-0">
                Read Note &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
