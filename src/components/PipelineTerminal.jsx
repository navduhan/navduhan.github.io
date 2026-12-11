"use client";

import { useState } from "react";

const PIPELINES = [
  {
    id: "pyseqrna",
    name: "pySeqRNA",
    badge: "Python · Bulk RNA-Seq Workflow",
    github: "https://github.com/navduhan/pyseqrna",
    description:
      "Integrated Python workflow for bulk RNA-seq quality control, adapter trimming, spliced alignment, gene and multimap gene-group quantification, generalized linear model differential expression, co-expression clustering, and functional enrichment.",
    command: `git clone https://github.com/usubioinfo/pyseqrna.git && cd pyseqrna
conda env create -f environment.yml && conda activate pyseqrna && pip install -e .
pyseqrna -i input_file.txt --dryrun
pyseqrna -i input_file.txt --threads 8 --local-jobs 2`,
  },
  {
    id: "metanextviro",
    name: "MetaNextViro",
    badge: "Nextflow DSL2 · Docker / Singularity · SLURM",
    github: "https://github.com/navduhan/metanextviro",
    description:
      "Modular Nextflow DSL2 pipeline for paired-end host read depletion, taxonomic classification, de novo viral assembly, genome completeness checks, and coverage reporting.",
    command: `nextflow run navduhan/metanextviro \\
  -profile slurm,singularity \\
  --input samplesheet.csv \\
  --host_depletion true \\
  --host_index /ref/indices/host_genome \\
  --kraken2_db /ref/databases/kraken2_viral \\
  --outdir ./results_metanextviro`,
  },
  {
    id: "pyvirseq",
    name: "PyVirSeq",
    badge: "Python CLI · Amplicon & Viral Consensus",
    github: "https://github.com/navduhan/pyvirseq",
    description:
      "Python package for viral read classification, targeted amplicon consensus reconstruction, sub-consensus variant screening, and local or SLURM execution.",
    command: `git clone https://github.com/navduhan/pyvirseq.git && cd pyvirseq
pip install -e .
pyvirseq --help`,
  },
  {
    id: "deepnec",
    name: "deepNEC 2.0",
    badge: "Python · PyTorch · Protein Sequence Classification",
    github: "https://github.com/usubioinfo/deepnec-2.0",
    description:
      "Alignment-free hierarchical classifier for predicting nitrogen-cycle enzyme families and Enzyme Commission (EC) subclasses directly from protein FASTA sequences.",
    command: `git clone https://github.com/usubioinfo/deepnec-2.0.git && cd deepnec-2.0
pip install -e .
deepnec --help`,
  },
];

export default function PipelineTerminal() {
  const [activeTab, setActiveTab] = useState("pyseqrna");
  const [copied, setCopied] = useState(false);

  const activePipeline = PIPELINES.find((p) => p.id === activeTab) || PIPELINES[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activePipeline.command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-[#0F172A]">Command-Line Quick Start</h2>

        {/* Clean Tab Buttons */}
        <div className="flex flex-wrap gap-1.5">
          {PIPELINES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActiveTab(p.id)}
              className={`px-3 py-1.5 rounded-[5px] text-[13px] font-medium transition-colors cursor-pointer ${
                activeTab === p.id
                  ? "bg-[#2980B9] text-white"
                  : "bg-white text-[#334155] border border-[#CBD5E1] hover:bg-[#F8FAFC]"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <p className="text-[14px] text-[#334155] leading-relaxed">
        {activePipeline.description}{" "}
        <a
          href={activePipeline.github}
          target="_blank"
          rel="noopener noreferrer"
          className="academic-link text-[13.5px]"
        >
          Repository &#8599;
        </a>
      </p>

      {/* Exact PySeqRNA Installation & Quick Start Code Panel */}
      <div className="code-box">
        <div className="code-box-header">
          <div className="flex items-center gap-2.5">
            <span className="text-[12.5px] font-semibold text-[#0F172A]">
              Installation &amp; Quick Start — {activePipeline.name}
            </span>
            <span className="text-[11.5px] font-mono text-[#475569] hidden sm:inline">
              ({activePipeline.badge})
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="px-2.5 py-1 rounded border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[#1E293B] text-[12px] font-medium transition-colors cursor-pointer"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="p-4 text-[13px] font-mono text-[#0F172A] overflow-x-auto leading-relaxed">
          <code>{activePipeline.command}</code>
        </pre>
      </div>
    </section>
  );
}
