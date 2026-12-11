import Link from "next/link";
import grants from "@/data/grants.json";

export const metadata = {
  title: "Research",
  description:
    "Research areas in computational genomics and multi-omics, sequence-based machine learning for molecular function, biological interaction networks, and open bioinformatics software and databases.",
};

const RESEARCH_SECTIONS = [
  {
    id: "genomics",
    title: "1. Computational Genomics, Sequencing Workflows & Multi-Omics",
    tools: "pySeqRNA · MetaNextViro · PyVirSeq · miPyRNA · SNVguru · CodonAdaptPy",
    summary:
      "Converting high-throughput sequencing datasets into reproducible biological findings requires explicit handling of read-mapping ambiguity, technical artifacts, batch effects, and coverage limits. This research area develops automated command-line workflows across transcriptomics, small RNA analysis, genomic variant annotation, and viral/microbial metagenomics.",
    points: [
      "Bulk and small RNA-seq analysis (pySeqRNA, miPyRNA) covering read quality control, spliced alignment, unique and multimap gene-group quantification, generalized linear model differential expression, co-expression clustering, and multi-ontology enrichment.",
      "Pathogen and metagenomic sequencing pipelines (MetaNextViro, PyVirSeq, SegVira, CodonAdaptPy) for paired-end host read depletion, de novo contig assembly, targeted amplicon genome reconstruction, coding-sequence frame auditing, and sub-consensus variant (iSNV) analysis.",
      "Crop, plant, and livestock genomics, including abiotic and biotic stress transcriptomics, single-nucleotide variant functional annotation (SNVguru), and genome-wide simple sequence repeat (SSR) marker curation.",
      "Joint interpretation of transcriptomic, small RNA, and genomic variation layers with explicit covariate modeling and uncertainty reporting.",
    ],
  },
  {
    id: "ml",
    title: "2. Machine Learning for Molecular Function & Subcellular Localization",
    tools: "deepNEC · deepNEC 2.0 · MINpred · PRGminer · AtSubP-2.0 · RSLpred2 · LegumeLoc",
    summary:
      "Many newly sequenced genes and environmental open reading frames share low sequence identity with experimentally characterized references, limiting standard homology transfer. We design alignment-free neural architectures and protein sequence models evaluated under strict sequence-identity partitioning.",
    points: [
      "Hierarchical enzyme and metabolic pathway classification (deepNEC, deepNEC 2.0, MINpred) predicting multi-level Enzyme Commission (EC) classes across biogeochemical and nitrogen-transformation pathways.",
      "Functional gene-family classification from primary protein sequence, including categorizing plant disease resistance proteins into eight functional domain classes (PRGminer).",
      "Proteome-scale prediction of single-compartment, dual-compartment, and membrane protein subcellular localization in model and crop species (AtSubP-2.0, RSLpred2, LegumeLoc).",
      "Sequence-identity clustering (e.g., MMseqs2/CD-HIT holdouts) and probability calibration to avoid homologous train–test leakage and quantify prediction confidence on divergent sequences.",
    ],
  },
  {
    id: "networks",
    title: "3. Systems Biology & Intra-/Inter-Species Interaction Networks",
    tools: "deepHPI · HuCoPIA · HuPoxNET · TritiKBdb · GreeningDB · APinet · HPInet",
    summary:
      "Cellular responses to stress and infection involve coordinated protein complexes and signaling pathways rather than isolated genes. We model intra- and inter-species protein–protein interaction networks and integrate them with expression and pathway data to generate testable biological hypotheses.",
    points: [
      "Sequence- and domain-informed prediction of host–pathogen and intra-species protein–protein interactions (deepHPI, APinet, HPInet).",
      "Comparative host–pathogen interactome resources across human–viral systems (HuCoPIA for Coronaviridae, HuPoxNET for Monkeypox virus) and crop–pathogen systems (TritiKBdb for wheat–Karnal bunt, GreeningDB for citrus HLB).",
      "Integration of predicted interaction networks with differential gene expression, co-expression modules, and metabolic pathway annotations while controlling for node-degree bias.",
      "Structure-based target prioritization and molecular docking resources (myDockDB), maintaining a clear distinction between computational interaction predictions and experimentally confirmed complexes.",
    ],
  },
  {
    id: "software",
    title: "4. Bioinformatics Software, Databases & Reproducible Workflows",
    tools: "Python · Nextflow DSL2 · Docker / Singularity · Web Servers",
    summary:
      "Computational methods are most useful when both experimental and computational researchers can inspect, rerun, and apply them directly. Methods developed across our projects are released as documented software packages, containerized workflows, and public web databases.",
    points: [
      "Open-source Python packages and Nextflow DSL2 workflows distributed via GitHub and Zenodo with versioned dependencies and checksum-verified model weights.",
      "Containerized execution profiles (Docker, Singularity/Apptainer, and SLURM) supporting consistent behavior across local workstations and shared institutional HPC clusters.",
      "Curated genomic marker and interactome databases (legumeSSRdb, citSATdb, ranchSATdb, GreeningDB, TritiKBdb, HuCoPIA, HuPoxNET, HPInet, myDockDB).",
      "Interactive web prediction interfaces for deepNEC, AtSubP-2.0, RSLpred2, PRGminer, LegumeLoc, and MINpred.",
    ],
  },
];

export default function ResearchGrantsPage() {
  const fundedProjects = grants.filter((g) => g.status === "Awarded" || g.status === "Completed");

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 md:py-12 space-y-12">
      {/* Page Header */}
      <header className="space-y-3 border-b border-[#E2E8F0] pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">Research</h1>
        <p className="text-[15.5px] text-[#334155] max-w-3xl leading-relaxed">
          My research develops computational methods connecting sequence variation, molecular function, and biological
          interaction networks, paired with open-source software and databases across plant, microbial, animal, viral,
          and human systems.
        </p>
      </header>

      {/* Four Research Areas */}
      <section className="space-y-6">
        {RESEARCH_SECTIONS.map((sec) => (
          <div key={sec.id} id={sec.id} className="academic-card p-6 space-y-4 scroll-mt-20">
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">{sec.title}</h2>
              <span className="mono-pill shrink-0">{sec.tools}</span>
            </div>

            <p className="text-[14.5px] text-[#1E293B] leading-relaxed">{sec.summary}</p>

            <ul className="space-y-2 text-[14px] text-[#334155] list-disc pl-5 leading-relaxed">
              {sec.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Understated Academic Research Support List (no boastful dollar banners) */}
      <section className="space-y-4 pt-2">
        <div className="border-b border-[#E2E8F0] pb-2.5">
          <h2 className="text-xl font-bold text-[#0F172A]">Research Support</h2>
          <p className="text-[13.5px] text-[#475569] mt-0.5">
            Sponsored research projects supporting host–pathogen interactomics, comparative genomics, and diagnostic
            bioinformatics.
          </p>
        </div>

        <div className="academic-card divide-y divide-[#E2E8F0]">
          {fundedProjects.map((project) => (
            <div key={project.id} className="p-5 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[13px] font-semibold text-[#2980B9]">
                  {project.agency}
                  {project.call ? ` (${project.call})` : ""}
                </span>
                <span className="text-[12.5px] font-mono text-[#475569]">
                  {project.period} &middot; {project.status}
                </span>
              </div>
              <h3 className="text-[15px] font-semibold text-[#0F172A] leading-snug">
                {project.title}
              </h3>
              <div className="text-[13px] text-[#334155]">
                <span className="font-medium text-[#0F172A]">Role:</span> {project.role}
              </div>
              <p className="text-[13.5px] text-[#475569] leading-relaxed pt-0.5">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quiet Cross-Links */}
      <section className="flex flex-wrap items-center gap-3 pt-2">
        <Link href="/software-tools/" className="btn-academic-primary">
          Software &amp; Databases
        </Link>
        <Link href="/publications/" className="btn-academic-blue-outline">
          Publications
        </Link>
      </section>
    </main>
  );
}
