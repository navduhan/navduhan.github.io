"use client";

import { useState } from "react";

export default function WebServersCatalog({ webServers }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const categories = [
    { id: "all", label: `All (${webServers.length})` },
    { id: "Interactomes", label: "Interactomes" },
    { id: "AI Models", label: "Sequence Predictors" },
    { id: "Genomics & Markers", label: "Genomic Markers" },
    { id: "Surveillance", label: "Epidemiology" },
  ];

  const filtered = webServers.filter((s) => {
    const matchesCategory = filter === "all" || s.category === filter;
    const matchesSearch =
      search === "" ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      (s.summary || s.description || "").toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
        <div>
          <h2 className="text-xl font-bold text-[#0F172A]">
            Biological Databases &amp; Web Servers ({webServers.length})
          </h2>
          <p className="text-[13.5px] text-[#475569] mt-0.5">
            Public prediction servers and curated genomic and interactome databases hosted at{" "}
            <span className="font-mono text-[12.5px]">kaabil.net</span> and{" "}
            <span className="font-mono text-[12.5px]">bioinfo.usu.edu</span>.
          </p>
        </div>
      </div>

      {/* Filter & Search Controls */}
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
          placeholder="Filter databases & servers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-64 px-3 py-1.5 text-[13px] rounded-[5px] border border-[#CBD5E1] bg-white text-[#0F172A] placeholder:text-[#64748B]"
        />
      </div>

      {/* 2-Column Clean Academic Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((server) => (
          <div key={server.id} className="academic-card p-5 flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[16px] font-bold text-[#0F172A] leading-snug">
                  {server.name}
                </h3>
                <span className="mono-pill shrink-0">{server.category}</span>
              </div>
              <p className="text-[13.5px] text-[#334155] leading-relaxed">
                {server.summary || server.description}
              </p>
            </div>

            <div className="pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between gap-2 text-[12.5px]">
              <span className="font-mono text-[#475569] truncate">
                {server.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </span>
              <a
                href={server.url}
                target="_blank"
                rel="noopener noreferrer"
                className="academic-link shrink-0"
              >
                Open Resource &#8599;
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
