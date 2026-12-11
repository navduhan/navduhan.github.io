import Link from "next/link";
import profile from "@/data/profile.json";
import publications from "@/data/publications.json";
import eduAwards from "@/data/education_awards.json";

const RESEARCH_AREAS = [
  {
    id: "genomics",
    title: "Computational Genomics & Multi-Omics",
    pill: "pySeqRNA · MetaNextViro · miPyRNA",
    description:
      "Automated workflows for bulk and small RNA-seq, genome-wide variant annotation, metagenomic assembly, and targeted amplicon sequencing across plant, microbial, animal, viral, and human datasets.",
    primaryLink: { href: "/research-grants/#genomics", label: "Methods & Scope" },
    secondaryLink: { href: "/software-tools/", label: "Software Packages" },
  },
  {
    id: "ml",
    title: "Machine Learning for Molecular Function",
    pill: "deepNEC · PRGminer · AtSubP-2.0",
    description:
      "Alignment-free neural networks and protein sequence representations for hierarchical enzyme classification, resistance-gene annotation, and single, dual, and membrane subcellular localization under sequence-identity holdouts.",
    primaryLink: { href: "/research-grants/#ml", label: "Methods & Scope" },
    secondaryLink: { href: "/publications/", label: "Related Papers" },
  },
  {
    id: "networks",
    title: "Systems Biology & Interaction Networks",
    pill: "deepHPI · HuCoPIA · TritiKBdb",
    description:
      "Prediction and comparative analysis of intra- and inter-species protein–protein interaction networks integrated with transcriptomic expression and pathway annotations to prioritize candidate functional hubs.",
    primaryLink: { href: "/research-grants/#networks", label: "Methods & Scope" },
    secondaryLink: { href: "/software-tools/#databases", label: "Interactome Databases" },
  },
  {
    id: "software",
    title: "Bioinformatics Software & Databases",
    pill: "Python · Nextflow DSL2 · Web Servers",
    description:
      "Open-source command-line packages, containerized HPC workflows, curated microsatellite and host–pathogen databases, and web prediction servers built for reproducible analysis.",
    primaryLink: { href: "/software-tools/", label: "Software & Databases" },
    secondaryLink: { href: "/blog/", label: "Technical Notes" },
  },
];

const SELECTED_KEYS = [
  "duhan2026deepnec2",
  "duhan2026ampvtargeted",
  "nadipelly2026prrsv",
  "duhan2025prgminer",
  "duhan2025atsubp",
  "duhan2025rslpred2",
];

function formatCitationVolume(pub) {
  if (!pub.volume && !pub.pages) return "";
  let s = "";
  if (pub.volume) {
    s += `, ${pub.volume}`;
    if (pub.issue) s += `(${pub.issue})`;
  }
  if (pub.pages) {
    s += pub.volume ? `:${pub.pages}` : `, ${pub.pages}`;
  }
  return s;
}

function highlightDuhan(authors) {
  const parts = authors.split(/(Duhan,\s*N\.[\*\$]*)/g);
  return parts.map((part, idx) =>
    /^Duhan,\s*N\./.test(part) ? (
      <strong key={idx} className="font-semibold text-[#0F172A]">
        {part}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export default function HomePage() {
  const selectedPubs = SELECTED_KEYS.map((k) => publications.find((p) => p.key === k)).filter(Boolean);

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 md:py-12 space-y-14">
      {/* Academic Profile Header */}
      <section className="flex flex-col sm:flex-row items-start gap-7 pb-10 border-b border-[#E2E8F0]">
        <img
          src="/naveen_duhan_portrait.png"
          alt="Naveen Duhan, Ph.D."
          className="w-28 h-28 sm:w-36 sm:h-36 rounded-lg object-cover border border-[#CBD5E1] shrink-0 bg-[#F8FAFC]"
        />

        <div className="space-y-4 min-w-0">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Naveen Duhan, Ph.D.
            </h1>
            <p className="text-[15.5px] font-medium text-[#334155] mt-1">
              Computational Biology &middot; Genomics, Machine Learning &amp; Systems Biology
            </p>
          </div>

          <div className="space-y-3 text-[15px] text-[#1E293B] leading-relaxed max-w-3xl">
            <p>
              I develop computational methods, command-line workflows, and biological databases for high-throughput
              sequencing and sequence-based functional analysis. My research spans bulk and small RNA-seq, genomic
              variant and metagenomic pipelines, alignment-free machine learning for enzyme and gene-family
              classification, and protein–protein interaction networks across plant, microbial, animal, viral, and
              human systems.
            </p>
            <p>
              I received my Ph.D. in Plant Sciences (Bioinformatics and Computational Biology) from Utah State
              University and currently work as Research Associate III in Bioinformatics at South Dakota State
              University.
            </p>
          </div>

          {/* Action Buttons matching PySeqRNA button styling */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <a
              href="/Naveen_Duhan_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-academic-primary"
            >
              Curriculum Vitae (PDF)
            </a>
            <a
              href={profile.googleScholar}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-academic-blue-outline"
            >
              <span>Google Scholar</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-academic-neutral"
            >
              <span>GitHub</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
            <a
              href={`https://orcid.org/${profile.orcid}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-academic-neutral"
            >
              <span>ORCID</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
            <a
              href={profile.researchGate}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-academic-neutral"
            >
              <span>ResearchGate</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
            <a href={`mailto:${profile.email}`} className="btn-academic-neutral">
              Email
            </a>
          </div>
        </div>
      </section>

      {/* Research Areas (2x2 clean grid modeled on PySeqRNA method cards) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
          <h2 className="text-xl font-bold text-[#0F172A]">Research Areas</h2>
          <Link href="/research-grants/" className="academic-link text-[13.5px]">
            Overview of Research &rarr;
          </Link>
        </div>

        <p className="text-[14.5px] text-[#334155] leading-relaxed">
          Research projects integrate sequencing workflows, homology-aware sequence modeling, and network analysis with
          open-source software packages and web databases.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {RESEARCH_AREAS.map((area) => (
            <div key={area.id} className="academic-card p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-[16px] font-bold text-[#0F172A] leading-snug">
                    {area.title}
                  </h3>
                  <span className="mono-pill shrink-0">{area.pill}</span>
                </div>
                <p className="text-[14px] text-[#334155] leading-relaxed">
                  {area.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-[13px]">
                <Link href={area.primaryLink.href} className="academic-link">
                  {area.primaryLink.label} &rarr;
                </Link>
                <Link
                  href={area.secondaryLink.href}
                  className="text-[#334155] hover:text-[#0F172A] font-medium text-decoration-none hover:underline underline-offset-3"
                >
                  {area.secondaryLink.label} &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Publications */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
          <h2 className="text-xl font-bold text-[#0F172A]">Selected Publications</h2>
          <Link href="/publications/" className="academic-link text-[13.5px]">
            All Publications ({publications.length}) &rarr;
          </Link>
        </div>

        <ol className="space-y-4 text-[14.5px] text-[#1E293B]">
          {selectedPubs.map((pub) => {
            const href = pub.doiPendingActivation && pub.url ? pub.url : pub.doi ? `https://doi.org/${pub.doi}` : pub.url;
            return (
              <li key={pub.key} className="academic-card p-4 space-y-1.5">
                <div className="font-semibold text-[#0F172A] leading-snug">
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#2980B9] transition-colors text-decoration-none text-current"
                    >
                      {pub.title}
                    </a>
                  ) : (
                    pub.title
                  )}
                </div>
                <div className="text-[13.5px] text-[#334155]">
                  {highlightDuhan(pub.authors)} ({pub.year}).{" "}
                  <em className="text-[#0F172A]">{pub.journal}</em>
                  {formatCitationVolume(pub)}
                  {pub.statusNote ? ` (${pub.statusNote})` : ""}.
                </div>
                {pub.doi && href && (
                  <div className="text-[12.5px] font-mono pt-0.5">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="academic-link"
                    >
                      DOI: {pub.doi}
                    </a>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Education & Academic Honors */}
      <section className="grid lg:grid-cols-12 gap-8 pt-2">
        {/* Education */}
        <div className="lg:col-span-7 space-y-4">
          <div className="border-b border-[#E2E8F0] pb-2.5">
            <h2 className="text-xl font-bold text-[#0F172A]">Education</h2>
          </div>

          <div className="academic-card divide-y divide-[#E2E8F0]">
            {eduAwards.education.map((item, idx) => (
              <div key={idx} className="p-4 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-[#0F172A]">
                    {item.degree}
                  </h3>
                  <span className="text-[12.5px] font-mono text-[#475569] shrink-0">
                    {item.period}
                  </span>
                </div>
                <div className="text-[13.5px] text-[#334155]">
                  {item.institution}, {item.location}
                  {item.department ? ` · ${item.department}` : ""}
                </div>
                {item.subjects && (
                  <div className="text-[13px] text-[#475569]">
                    Subjects: {item.subjects}
                  </div>
                )}
                {item.thesis && (
                  <div className="text-[13px] text-[#475569] pt-0.5">
                    <span className="font-medium text-[#334155]">
                      {item.degree.includes("Ph.D.") ? "Dissertation:" : "Thesis:"}
                    </span>{" "}
                    <em>{item.thesis}</em>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Academic Honors & Teaching Summary */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <div className="border-b border-[#E2E8F0] pb-2.5">
              <h2 className="text-xl font-bold text-[#0F172A]">Honors &amp; Awards</h2>
            </div>

            <div className="academic-card divide-y divide-[#E2E8F0]">
              {eduAwards.awards.map((award, idx) => (
                <div key={idx} className="p-4 space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-[#0F172A]">
                      {award.title}
                    </h3>
                    <span className="text-[12.5px] font-mono text-[#475569] shrink-0">
                      {award.year}
                    </span>
                  </div>
                  <div className="text-[13px] font-medium text-[#334155]">
                    {award.institution}
                  </div>
                  <p className="text-[13px] text-[#475569] leading-relaxed">
                    {award.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="academic-card p-5 space-y-2.5 bg-[#F8FAFC]">
            <h3 className="text-[15.5px] font-bold text-[#0F172A]">
              Teaching &amp; Technical Notes
            </h3>
            <p className="text-[13.5px] text-[#334155] leading-relaxed">
              Course materials from university bioinformatics teaching at Utah State University and Punjab Agricultural
              University, alongside methodological notes on viral variant calling, Nextflow workflows, and RNA-seq
              modeling.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-[13px]">
              <Link href="/teaching/" className="academic-link">
                Teaching &amp; Service &rarr;
              </Link>
              <Link href="/blog/" className="academic-link">
                Technical Notes &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
