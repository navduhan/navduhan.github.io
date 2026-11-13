import Link from "next/link";
import grants from "@/data/grants.json";
import profile from "@/data/profile.json";

export const metadata = {
  title: "Research & Grants — Dr. Naveen Duhan",
  description:
    "Four research pillars in computational biology—computational genomics & multi-omics, AI & machine learning for molecular function, systems biology & interaction networks, and open web servers & reproducible software—supported by $2.10M in awarded research grants.",
};

const FOUR_PILLARS = [
  {
    number: "01",
    title: "Computational Genomics, NGS & Multi-Omics",
    tagline: "Reproducible workflows from raw sequencing reads to multi-layer biological interpretation",
    accentColor: "border-sky-500",
    badgeBg: "bg-sky-100 text-sky-800",
    coreTools: ["pySeqRNA", "MetaNextViro", "miPyRNA", "SNVguru", "PyVirSeq", "SegVira"],
    description:
      "High-throughput sequencing is routine, yet converting noisy, multi-assay datasets into reproducible biological conclusions remains a central challenge. This pillar builds end-to-end workflows for bulk RNA-Seq, small RNA, variant calling, metagenomics, and targeted amplicon sequencing across plant, microbial, animal, viral, and human systems.",
    keyDirections: [
      "Automated transcriptomics and small RNA suites (pySeqRNA, miPyRNA) handling quality control, unique and multi-mapped read quantification, differential expression, and functional enrichment.",
      "Comparative, microbial, and viral genomics (MetaNextViro, PyVirSeq, SegVira, CodonAdaptPy) for genome assembly, targeted amplicon reconstruction, codon-adaptation analysis, and intra-host variant (iSNV) quantification.",
      "Plant, crop, and animal genomics: abiotic and biotic stress transcriptomics, genome-wide SNV functional annotation (SNVguru), and polymorphic SSR marker discovery across diverse species.",
      "Multi-omics integration linking transcriptomic, small RNA, genomic variation, and epigenomic assays with explicit tracking of batch effects and measurement uncertainty.",
    ],
  },
  {
    number: "02",
    title: "AI & Machine Learning for Molecular Function",
    tagline: "Alignment-free deep learning and protein language models with homology-aware evaluation",
    accentColor: "border-cyan-500",
    badgeBg: "bg-cyan-100 text-cyan-800",
    coreTools: ["deepNEC 2.0", "PRGminer", "MINpred", "AtSubP-2.0", "RSLpred2", "LegumeLoc"],
    description:
      "Sequenced genomes contain millions of uncharacterized proteins whose functions cannot be resolved by sequence similarity alone. This pillar develops alignment-free deep neural networks and protein language model architectures that predict molecular function and localization directly from primary sequence while guarding against data leakage.",
    keyDirections: [
      "Hierarchical enzyme and metabolic pathway classification (deepNEC, deepNEC 2.0, MINpred) across multi-level Enzyme Commission classes and biogeochemical pathways.",
      "Functional gene family discovery and annotation, including deep learning classification of plant disease resistance genes into eight functional classes (PRGminer).",
      "Proteome-scale single-label, dual-localization, and membrane-protein subcellular localization prediction across reference and crop proteomes (AtSubP-2.0, RSLpred2, LegumeLoc).",
      "Sequence-identity clustering, phylogenetically stratified train/test partitioning, and calibrated probability estimation so reported accuracy generalizes to divergent, out-of-distribution proteins.",
    ],
  },
  {
    number: "03",
    title: "Systems Biology & Interaction Networks",
    tagline: "Intra- and inter-species interactomes integrated with expression and regulatory pathways",
    accentColor: "border-indigo-500",
    badgeBg: "bg-indigo-100 text-indigo-800",
    coreTools: ["deepHPI", "HuCoPIA", "HuPoxNET", "TritiKBdb", "GreeningDB", "APinet", "HPInet"],
    description:
      "Complex phenotypes emerge from coordinated molecular networks rather than isolated genes. This pillar predicts and analyzes protein–protein interaction networks within and across species, integrating network topology with expression dynamics, pathway structure, and molecular docking to generate testable mechanistic hypotheses.",
    keyDirections: [
      "Deep learning and sequence/domain-based prediction of intra- and inter-species protein–protein interactions (deepHPI, APinet, HPInet) across plant, microbial, animal, and human systems.",
      "Comparative host–pathogen interactome atlases spanning human–viral (HuCoPIA, HuPoxNET) and crop–pathogen systems (GreeningDB, TritiKBdb).",
      "Multi-layer integration of interactomes with differential gene expression, co-expression modules, metabolic pathways, and degree-bias controls to prioritize functional hubs.",
      "Structure-informed screening and molecular docking (myDockDB) while explicitly distinguishing computational interaction capacity from experimentally validated complexes.",
    ],
  },
  {
    number: "04",
    title: "Web Servers, Databases & Reproducible Software",
    tagline: "Open, FAIR computational infrastructure used by 24,000+ researchers in 140+ countries",
    accentColor: "border-[#ff671f]",
    badgeBg: "bg-orange-100 text-[#e65100]",
    coreTools: ["19 Web Resources", "10 Software Tools", "Nextflow DSL2", "Docker / Singularity"],
    description:
      "Computational methods achieve broad scientific impact only when experimental and quantitative researchers alike can run, inspect, and reproduce them. This pillar engineers open-source Python packages, containerized HPC pipelines, curated biological databases, and long-running web servers.",
    keyDirections: [
      "19 public web servers and biological databases hosted across kaabil.net and bioinfo.usu.edu, serving 24,000+ users across 140+ countries (verified via Google Analytics 4).",
      "Curated genomic and interactome databases: legumeSSRdb, citSATdb, ranchSATdb, GreeningDB, TritiKBdb, HuCoPIA, HuPoxNET, HPInet, myDockDB, and covidTracker.",
      "Portable, containerized workflows (Nextflow DSL2, Docker, Singularity, SLURM HPC) ensuring bit-reproducible execution from laptops to institutional clusters.",
      "10 open-source Python and workflow packages distributed on GitHub, PyPI, Bioconda, and Zenodo with checksum-verified model weights and comprehensive documentation.",
    ],
  },
];

export default function ResearchGrantsPage() {
  const activeGrants = grants.filter((g) => g.status === "Awarded");
  const completedGrants = grants.filter((g) => g.status === "Completed");
  const pendingGrants = grants.filter((g) => g.status === "Pending");

  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-16">
      {/* Page Header */}
      <div className="space-y-4 border-b border-sky-100 pb-8">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
          <span className="w-2.5 h-1 rounded bg-sky-500" />
          Research Program &bull; Computational Biology &bull; {profile.metrics.grantsFunding} Awarded Grants
        </div>
        <h1 className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight">
          Research Pillars &amp; Funded Grants
        </h1>
        <p className="text-base md:text-lg text-slate-600 max-w-4xl leading-relaxed">
          My research program develops computational methods that connect genomic variation, molecular function, and
          systems-level biological networks—pairing reproducible sequencing workflows, homology-aware machine learning,
          and open web resources across plant, microbial, animal, viral, and human biology.
        </p>

        {/* Domain Tags Strip */}
        <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono">
          <span className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider mr-1">
            Scientific Domains:
          </span>
          {[
            "NGS & Transcriptomics",
            "Multi-Omics Integration",
            "Deep Learning & AI",
            "Protein Language Models",
            "Systems Biology",
            "Interaction Networks",
            "Web Servers & Databases",
            "Comparative & Viral Genomics",
            "Plant, Animal & Human Systems",
          ].map((tag, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-md bg-white border border-sky-200 text-sky-800 font-medium shadow-2xs"
            >
              #{tag.replace(/\s+/g, "")}
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 1: DEEP EXPLANATION OF THE FOUR PILLARS */}
      <section className="space-y-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-cyan-800">
            <span className="w-2 h-2 rounded-full bg-cyan-500" />
            Core Scientific Architecture
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900">
            The Four Pillars of My Research Program
          </h2>
          <p className="text-slate-600 text-sm max-w-3xl">
            Each pillar addresses a distinct methodological bottleneck while feeding curated datasets, calibrated
            predictors, and open software into a unified computational biology framework.
          </p>
        </div>

        <div className="space-y-8">
          {FOUR_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className={`card-colorful p-8 md:p-10 border-l-6 ${pillar.accentColor} bg-white space-y-5`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className={`px-2.5 py-0.5 rounded font-mono text-xs font-bold ${pillar.badgeBg}`}>
                      PILLAR {pillar.number}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {pillar.coreTools.join(" • ")}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-display font-bold text-slate-900">
                    {pillar.title}
                  </h3>
                </div>
                <div className="text-xs font-mono text-sky-700 bg-sky-50 px-3 py-1.5 rounded-lg border border-sky-100 shrink-0">
                  {pillar.tagline}
                </div>
              </div>

              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                {pillar.description}
              </p>

              <div className="space-y-2.5 pt-2">
                <h4 className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
                  Key Research Directions &amp; Methodologies:
                </h4>
                <div className="grid md:grid-cols-2 gap-3 pt-1">
                  {pillar.keyDirections.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FUNDING SUMMARY BAR */}
      <section className="grid sm:grid-cols-3 gap-4">
        <div className="card-colorful p-6 border-l-4 border-l-sky-600 space-y-1">
          <div className="text-xs font-mono text-slate-500 uppercase font-bold">Total Awarded Portfolio</div>
          <div className="text-2xl md:text-3xl font-mono font-extrabold text-sky-800 font-mono-nums">
            {profile.metrics.totalAwarded}
          </div>
          <div className="text-xs text-slate-500">4 competitive federal &amp; foundation awards</div>
        </div>
        <div className="card-colorful p-6 border-l-4 border-l-emerald-600 space-y-1">
          <div className="text-xs font-mono text-slate-500 uppercase font-bold">Current Active Grants</div>
          <div className="text-2xl md:text-3xl font-mono font-extrabold text-[#138808] font-mono-nums">
            {profile.metrics.activeGrants}
          </div>
          <div className="text-xs text-slate-500">USDA-APHIS ($250K Subaward PI) &amp; USDA-NIFA (Co-I)</div>
        </div>
        <div className="card-colorful p-6 border-l-4 border-l-amber-500 space-y-1">
          <div className="text-xs font-mono text-slate-500 uppercase font-bold">Completed &amp; Pending</div>
          <div className="text-2xl md:text-3xl font-mono font-extrabold text-slate-800 font-mono-nums">
            $300K <span className="text-sm font-normal text-slate-400">/</span> $541K
          </div>
          <div className="text-xs text-slate-500">2 Completed FFAR Awards &bull; 1 Pending NIH Co-PI</div>
        </div>
      </section>

      {/* SECTION 2A: CURRENT AWARDED GRANTS ($1,798,992) */}
      <section className="space-y-8 pt-2">
        <div className="space-y-2 border-b border-sky-100 pb-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-800">
            <span className="w-2 h-2 rounded-full bg-[#138808]" />
            Current Active Funding &bull; {profile.metrics.activeGrants} Awarded
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900">
            Current Awarded Research Grants
          </h2>
          <p className="text-slate-600 text-sm max-w-3xl">
            Active federal awards supporting integrative host–pathogen interactomics, multi-omics analysis, and
            genomic surveillance pipelines.
          </p>
        </div>

        <div className="space-y-6">
          {activeGrants.map((grant) => {
            const isAphis = grant.agency.includes("APHIS");
            const borderClass = isAphis ? "border-l-sky-600" : "border-l-emerald-600";
            const badgeBg = isAphis ? "bg-sky-100 text-sky-800" : "bg-emerald-100 text-emerald-800";
            const amountColor = isAphis ? "text-sky-800" : "text-emerald-800";

            return (
              <div
                key={grant.id}
                className={`card-colorful p-8 border-l-6 ${borderClass} bg-white space-y-4`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1 max-w-3xl">
                    <span className={`inline-block px-2.5 py-1 rounded font-mono text-xs font-bold mb-1 ${badgeBg}`}>
                      {grant.status.toUpperCase()} &bull; {grant.period} &bull; {grant.agency}
                      {grant.call ? ` (${grant.call})` : ""}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-bold text-slate-900 leading-snug">
                      {grant.title}
                    </h3>
                    <p className="text-sm font-semibold text-slate-700">
                      Role: <span className="text-sky-700 font-bold">{grant.role}</span>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className={`text-2xl md:text-3xl font-mono font-extrabold font-mono-nums ${amountColor}`}>
                      {grant.amount}
                    </div>
                    {grant.subaward && (
                      <div className="text-xs text-sky-700 font-mono font-semibold mt-0.5 bg-sky-50 px-2 py-0.5 rounded border border-sky-200 inline-block">
                        {grant.subaward}
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                  {grant.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2 text-xs font-mono">
                  {grant.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-slate-50 border border-slate-200 text-slate-700 px-2.5 py-0.5 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 2B: COMPLETED GRANTS ($300,000) */}
      {completedGrants.length > 0 && (
        <section className="space-y-6 pt-2">
          <div className="space-y-2 border-b border-sky-100 pb-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
              <span className="w-2 h-2 rounded-full bg-sky-600" />
              Completed Sponsored Research &bull; {profile.metrics.completedGrants} Awarded
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900">
              Completed Research Grants
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {completedGrants.map((grant) => (
              <div
                key={grant.id}
                className="card-colorful p-7 border-l-4 border-l-sky-500 bg-white space-y-3.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="px-2.5 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200 font-bold">
                      COMPLETED &bull; {grant.period}
                    </span>
                    <span className="font-extrabold text-sky-800 font-mono-nums text-base">{grant.amount}</span>
                  </div>
                  <div className="text-xs font-mono text-slate-500 font-semibold">
                    {grant.agency} &bull; Role: <span className="text-slate-800 font-bold">{grant.role}</span>
                  </div>
                  <h3 className="font-display font-bold text-slate-900 text-base leading-snug">
                    {grant.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                    {grant.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100 text-[11px] font-mono">
                  {grant.tags.map((tag) => (
                    <span key={tag} className="bg-slate-50 border border-slate-200 text-slate-600 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: PENDING PROPOSALS ($541,362) */}
      {pendingGrants.length > 0 && (
        <section className="space-y-6 pt-2">
          <div className="space-y-2 border-b border-sky-100 pb-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-800">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Pending Extramural Support &bull; $541,362 Under Review
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900">
              Pending Proposals Under Review
            </h2>
          </div>

          <div className="space-y-6">
            {pendingGrants.map((grant) => (
              <div
                key={grant.id}
                className="card-colorful p-7 border-l-4 border-l-amber-400 bg-white space-y-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 max-w-3xl">
                    <span className="inline-block px-2.5 py-0.5 rounded bg-amber-100 text-amber-900 text-xs font-mono font-bold">
                      PENDING &bull; {grant.agency} &bull; {grant.period}
                    </span>
                    <h3 className="font-display font-bold text-slate-900 text-lg md:text-xl leading-snug pt-1">
                      {grant.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-600 font-semibold">
                      Role: <span className="text-amber-800 font-bold">{grant.role}</span>
                    </p>
                  </div>
                  <div className="text-xl md:text-2xl font-mono font-extrabold text-slate-800 font-mono-nums">
                    {grant.amount}
                  </div>
                </div>
                <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
                  {grant.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100 text-[11px] font-mono">
                  {grant.tags.map((tag) => (
                    <span key={tag} className="bg-slate-50 border border-slate-200 text-slate-600 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 4: COLLABORATIVE PHILOSOPHY & SCIENTIFIC HORIZONS */}
      <section className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-sky-950 via-slate-900 to-slate-950 text-white space-y-6 border border-sky-800/50 shadow-xl">
        <div className="space-y-2">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
            Methodological Rigor &bull; Reproducible Open Science
          </div>
          <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
            Reproducible Computational Biology Across Genomes, Proteins &amp; Networks
          </h3>
        </div>
        <div className="grid md:grid-cols-2 gap-8 text-slate-300 text-sm md:text-base leading-relaxed">
          <p>
            Biological datasets are heterogeneous, evolutionary histories confound naive train/test splits, and sequence
            similarity alone rarely establishes mechanism. Across all four pillars, my work enforces homology-aware
            validation, calibrated confidence reporting, and a clear boundary between computational predictions and
            experimentally established functions.
          </p>
          <p>
            Every method developed in my research program is engineered for long-term community reuse—packaged as
            documented command-line software, containerized workflows, or freely accessible web servers and databases so
            collaborators across plant biology, microbiology, animal science, virology, and human health can build
            directly on our work.
          </p>
        </div>
        <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono">
          <Link
            href="/software-tools/"
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold transition flex items-center gap-1.5 text-decoration-none"
          >
            <span>Explore 10 Software Tools &amp; 19 Web Resources</span> &rarr;
          </Link>
          <Link
            href="/publications/"
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sky-200 border border-white/15 font-bold transition flex items-center gap-1.5 text-decoration-none"
          >
            <span>Read 34 Scholarly Publications</span> &rarr;
          </Link>
        </div>
      </section>
    </main>
  );
}
