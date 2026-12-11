"use client";

import { useState } from "react";

function renderAuthorsWithHighlight(authors) {
  const parts = authors.split(/(Duhan,\s*N\.[\*\$]*)/g);
  return parts.map((part, idx) =>
    /^Duhan,\s*N\./.test(part) ? (
      <strong key={idx} className="text-[#0F172A] font-semibold">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

function formatVolumePages(pub) {
  if (!pub.volume && !pub.pages) return "";
  let out = "";
  if (pub.volume) {
    out += `, ${pub.volume}`;
    if (pub.issue) out += `(${pub.issue})`;
  }
  if (pub.pages) {
    out += pub.volume ? `:${pub.pages}` : `, ${pub.pages}`;
  }
  return out;
}

export default function PublicationsList({ publications }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [copiedKey, setCopiedKey] = useState(null);

  const categories = [
    { id: "all", label: `All (${publications.length})` },
    { id: "genomics", label: `Genomics & Multi-Omics (${publications.filter((p) => p.category === "genomics").length})` },
    { id: "interactome", label: `Interaction Networks (${publications.filter((p) => p.category === "interactome").length})` },
    { id: "ai", label: `Machine Learning (${publications.filter((p) => p.category === "ai").length})` },
    { id: "viral", label: `Viral Genomics (${publications.filter((p) => p.category === "viral").length})` },
  ];

  const filtered = publications.filter((p) => {
    const matchesCategory = filter === "all" || p.category === filter;
    const q = search.toLowerCase();
    const matchesSearch =
      q === "" ||
      p.title.toLowerCase().includes(q) ||
      p.authors.toLowerCase().includes(q) ||
      p.journal.toLowerCase().includes(q) ||
      (p.doi && p.doi.toLowerCase().includes(q)) ||
      p.year.toString().includes(q);
    return matchesCategory && matchesSearch;
  });

  const copyBibtex = (key, bibtex) => {
    navigator.clipboard.writeText(bibtex);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row gap-3 justify-between items-stretch lg:items-center">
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
          placeholder="Filter by title, author, journal, DOI, year..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full lg:w-72 px-3 py-1.5 text-[13px] rounded-[5px] border border-[#CBD5E1] bg-white text-[#0F172A] placeholder:text-[#64748B]"
        />
      </div>

      {/* Count & Author Footnote */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#475569]">
        <span>
          Showing <strong className="text-[#0F172A] font-mono-nums">{filtered.length}</strong> of{" "}
          {publications.length} publications
        </span>
        <span className="font-mono text-[12px]">
          * Corresponding author &middot; $ Equal contribution
        </span>
      </div>

      {/* Clean Numbered Academic Bibliography */}
      <div className="academic-card divide-y divide-[#E2E8F0]">
        {filtered.map((pub) => {
          const itemNumber = publications.length - publications.indexOf(pub);
          const hasValidDoi = Boolean(pub.doi && /^10\.\d{4,9}\//.test(pub.doi));
          const doiTargetHref =
            pub.doiPendingActivation && pub.url
              ? pub.url
              : hasValidDoi
              ? `https://doi.org/${pub.doi}`
              : null;
          const primaryHref = doiTargetHref || pub.url;

          return (
            <div key={pub.key} className="p-4 sm:p-5 flex gap-3.5 items-start">
              <span className="font-mono text-[13px] text-[#475569] font-medium pt-0.5 w-7 shrink-0 text-right">
                {itemNumber}.
              </span>

              <div className="flex-1 min-w-0 space-y-1.5">
                <h3 className="text-[15.5px] font-semibold text-[#0F172A] leading-snug">
                  {primaryHref ? (
                    <a
                      href={primaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#2980B9] transition-colors text-decoration-none text-current"
                    >
                      {pub.title}
                    </a>
                  ) : (
                    pub.title
                  )}
                </h3>

                <p className="text-[14px] text-[#334155] leading-relaxed">
                  {renderAuthorsWithHighlight(pub.authors)} ({pub.year}).{" "}
                  <em className="text-[#0F172A]">{pub.journal}</em>
                  {formatVolumePages(pub)}
                  {pub.statusNote ? ` (${pub.statusNote})` : ""}.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-[12.5px]">
                  {hasValidDoi && doiTargetHref ? (
                    <a
                      href={doiTargetHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono academic-link"
                    >
                      DOI: {pub.doi}
                    </a>
                  ) : (
                    pub.url && (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="academic-link"
                      >
                        {pub.externalLabel || "Publisher Record"} &#8599;
                      </a>
                    )
                  )}

                  <button
                    type="button"
                    onClick={() => copyBibtex(pub.key, pub.bibtex)}
                    className="font-mono text-[12px] text-[#475569] hover:text-[#2980B9] cursor-pointer transition-colors"
                  >
                    {copiedKey === pub.key ? "[BibTeX Copied]" : "[Copy BibTeX]"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
