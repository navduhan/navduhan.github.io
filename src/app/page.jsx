import Link from "next/link";
import profile from "@/data/profile.json";
import grants from "@/data/grants.json";
import articles from "@/data/blog.json";
import teaching from "@/data/teaching.json";
import eduAwards from "@/data/education_awards.json";

export default function HomePage() {
  const awardedGrants = grants.filter((g) => g.status === "Awarded");

  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-16">
      {/* Hero Section */}
      <section className="grid lg:grid-cols-12 gap-10 items-center pt-2">
        <div className="lg:col-span-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-sky-50 to-cyan-50 border border-sky-200/80 text-sky-800 text-xs font-semibold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#138808]" />
            Computational Biologist &bull; Genomics &amp; Multi-Omics &bull; AI / ML &bull; Systems Biology &bull; Open Resources
          </div>

          <h1 className="text-3xl md:text-5xl font-display font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Building sequencing, <span className="hero-gradient-text">AI</span> and network methods, and the open web servers &amp; databases that make them usable.
          </h1>

          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
            I develop reproducible workflows for high-throughput sequencing and multi-omics, sequence-based machine
            learning predictors of molecular function, and systems-level interaction networks—deployed as open software,
            databases, and web servers across plant, microbial, animal, viral, and human systems.
          </p>

          {/* Quick Credentials Strip */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs font-mono">
            <span className="px-3 py-1.5 rounded-lg bg-white border border-sky-100 text-slate-700 font-semibold shadow-xs">
              🎓 Ph.D. Dec 2024 &bull; Utah State University
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[#138808] font-semibold shadow-xs flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#138808]" />
              {profile.metrics.grantsFunding} Awarded Grants ($1.80M Active)
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-white border border-sky-100 text-sky-800 font-semibold shadow-xs">
              🌍 {profile.metrics.globalUsers} Users &bull; {profile.metrics.countries} Countries
            </span>
          </div>

          {/* Scientific Domain & Technology Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-mono">
            <span className="text-slate-400 font-bold text-[11px] uppercase tracking-wider mr-1">Focus Areas:</span>
            {[
              "NGS & Transcriptomics",
              "Multi-Omics Integration",
              "Deep Learning & AI",
              "Protein Language Models",
              "Systems Biology",
              "Interaction Networks",
              "Web Servers & Databases",
              "Comparative & Viral Genomics",
            ].map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-md bg-white border border-sky-200 text-sky-800 text-[11px] font-semibold shadow-2xs hover:border-sky-400 transition"
              >
                #{tag.replace(/\s+/g, "")}
              </span>
            ))}
          </div>
        </div>

        {/* Hero Metric & Portrait Card */}
        <div className="lg:col-span-4">
          <div className="p-7 rounded-2xl bg-gradient-to-br from-white via-sky-50/60 to-blue-50/80 border border-sky-200 shadow-xl shadow-sky-500/10 space-y-5 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-br from-cyan-400/20 to-sky-500/20 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center gap-4">
              <img
                src="/naveen_duhan_portrait.png"
                alt="Dr. Naveen Duhan"
                className="w-16 h-16 rounded-2xl object-cover shadow-lg shadow-sky-500/25 border-2 border-white ring-2 ring-sky-300"
              />
              <div>
                <h3 className="font-display font-bold text-slate-900 text-lg">Dr. Naveen Duhan</h3>
                <p className="text-xs text-sky-700 font-semibold">Computational Biology &amp; Genomics</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[11px] text-slate-500 hover:text-sky-700 font-mono transition"
                >
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-sky-100 font-mono text-xs">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Awarded Research Funding</span>
                <span className="font-bold text-sky-800 bg-sky-100/70 px-2 py-0.5 rounded font-mono-nums">
                  {profile.metrics.grantsFunding} ($1.80M Active)
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Global Resource Reach</span>
                <span className="font-bold text-cyan-800 bg-cyan-100/70 px-2 py-0.5 rounded font-mono-nums">
                  {profile.metrics.globalUsers} ({profile.metrics.countries})
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Publications &amp; Citations</span>
                <span className="font-bold text-indigo-800 bg-indigo-100/70 px-2 py-0.5 rounded font-mono-nums">
                  {profile.metrics.publications} &bull; {profile.metrics.citations} (h={profile.metrics.hIndex})
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 font-medium">Software &amp; Web Servers</span>
                <span className="font-bold text-[#138808] bg-emerald-50 px-2 py-0.5 rounded font-mono-nums">
                  {profile.metrics.softwarePackages} Tools &bull; {profile.metrics.webServers} Servers
                </span>
              </div>
            </div>

            {/* Direct Scholarly Profile Links */}
            <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-sky-100 text-[11px] font-mono font-semibold text-slate-600">
              <a
                href={profile.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded bg-white border border-sky-200 hover:border-sky-400 hover:text-sky-800 transition"
              >
                Scholar
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded bg-white border border-sky-200 hover:border-sky-400 hover:text-sky-800 transition"
              >
                GitHub
              </a>
              <a
                href={`https://orcid.org/${profile.orcid}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded bg-white border border-sky-200 hover:border-sky-400 hover:text-sky-800 transition"
              >
                ORCID
              </a>
              <a
                href={profile.researchGate}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded bg-white border border-sky-200 hover:border-sky-400 hover:text-sky-800 transition"
              >
                ResearchGate
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-1 rounded bg-white border border-sky-200 hover:border-sky-400 hover:text-sky-800 transition"
              >
                LinkedIn
              </a>
            </div>

            <Link
              href="/research-grants/"
              className="w-full py-2.5 rounded-xl bg-white hover:bg-sky-50 text-sky-700 border border-sky-300 font-semibold text-xs transition flex items-center justify-center gap-1.5 shadow-xs text-decoration-none"
            >
              <span>Explore Research Pillars &amp; Grants</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* EXTERNALLY FUNDED RESEARCH PORTFOLIO BANNER */}
      <section className="banner-gradient rounded-3xl p-8 md:p-10 text-white relative overflow-hidden">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />

        <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
          <div className="md:col-span-8 space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/20 border border-cyan-300/40 text-cyan-200 text-xs font-mono font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#ff671f] shadow-xs shadow-orange-500" />
              Competitive Research Funding &bull; 2024 – 2029
            </div>
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white tracking-tight leading-snug">
              <span className="text-[#ff944d] font-extrabold">{profile.metrics.grantsFunding}</span> in Externally Funded
              Computational Biology &amp; Genomics Research
            </h2>
            <p className="text-sky-100 text-sm md:text-base leading-relaxed max-w-2xl">
              Supported by federal and foundation awards spanning multi-omics interactome modeling, evolutionary
              genomics, and reproducible bioinformatics pipelines—including PI of a{" "}
              <strong className="text-white font-semibold">$250,000 subaward</strong> on a{" "}
              <strong className="text-white font-semibold">$1.30M USDA-APHIS</strong> award, Co-I on a{" "}
              <strong className="text-white font-semibold">$500K USDA-NIFA</strong> grant, and Co-I on{" "}
              <strong className="text-white font-semibold">$300K in completed FFAR</strong> awards.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono text-cyan-100">
              {awardedGrants.map((g) => (
                <span key={g.id} className="bg-white/10 px-2.5 py-1 rounded-md border border-white/15">
                  {g.agency}: {g.amount} ({g.role})
                </span>
              ))}
              <span className="bg-white/10 px-2.5 py-1 rounded-md border border-white/15">
                FFAR (2 Completed): $300,000 (Co-I)
              </span>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3 justify-center items-start md:items-end">
            <Link href="/research-grants/" className="btn-saffron text-sm text-decoration-none">
              <span>View Full Grant Portfolio</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            <span className="text-xs text-sky-200 font-mono">
              $1.80M Active &bull; $300K Completed &bull; $541K Pending NIH
            </span>
          </div>
        </div>
      </section>

      {/* FOUR SCIENTIFIC RESEARCH PILLARS */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-sky-100 pb-3 gap-2">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
              <span className="w-2.5 h-1 rounded bg-sky-500" />
              Research Program &bull; Four Scientific Pillars
            </div>
            <h2 className="text-2xl font-display font-bold text-slate-900 mt-1">
              From Sequencing Data to Predictive Models &amp; Open Resources
            </h2>
          </div>
          <Link
            href="/research-grants/"
            className="text-xs font-mono font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1 hover:underline"
          >
            <span>Explore Four Scientific Pillars</span> &rarr;
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Pillar 1 */}
          <div className="card-colorful p-7 space-y-3.5 border-l-4 border-l-sky-500">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded bg-sky-100 text-sky-800 text-xs font-mono font-bold">
                PILLAR 01
              </span>
              <span className="text-xs font-mono text-slate-400">pySeqRNA &bull; MetaNextViro &bull; miPyRNA</span>
            </div>
            <h3 className="font-display font-bold text-slate-900 text-lg">
              Computational Genomics, NGS &amp; Multi-Omics
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Reproducible workflows that turn raw sequencing reads into biological insight across RNA-Seq, small RNA,
              metagenomics, targeted amplicons, and variant analysis—applied across plant stress biology, microbial and
              viral genomics, livestock markers, and human transcriptomes.
            </p>
            <div className="text-xs font-mono text-sky-700 pt-2 flex flex-wrap gap-2">
              <span className="bg-sky-50 px-2 py-0.5 rounded border border-sky-100">RNA-Seq &amp; Small RNA</span>
              <span className="bg-sky-50 px-2 py-0.5 rounded border border-sky-100">Metagenomics</span>
              <span className="bg-sky-50 px-2 py-0.5 rounded border border-sky-100">Variant Analysis</span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="card-colorful p-7 space-y-3.5 border-l-4 border-l-cyan-500">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded bg-cyan-100 text-cyan-800 text-xs font-mono font-bold">
                PILLAR 02
              </span>
              <span className="text-xs font-mono text-slate-400">deepNEC 2.0 &bull; PRGminer &bull; AtSubP-2.0</span>
            </div>
            <h3 className="font-display font-bold text-slate-900 text-lg">
              AI &amp; Machine Learning for Molecular Function
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Alignment-free deep learning and protein language models that infer hierarchical enzyme classes, disease
              resistance genes, and single, dual, and membrane subcellular localization directly from sequence,
              benchmarked under homology-aware splits with calibrated uncertainty.
            </p>
            <div className="text-xs font-mono text-teal-700 pt-2 flex flex-wrap gap-2">
              <span className="bg-teal-50 px-2 py-0.5 rounded border border-teal-100">Deep Learning</span>
              <span className="bg-teal-50 px-2 py-0.5 rounded border border-teal-100">Protein Language Models</span>
              <span className="bg-teal-50 px-2 py-0.5 rounded border border-teal-100">Homology-Aware Evaluation</span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="card-colorful p-7 space-y-3.5 border-l-4 border-l-indigo-500">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded bg-indigo-100 text-indigo-800 text-xs font-mono font-bold">
                PILLAR 03
              </span>
              <span className="text-xs font-mono text-slate-400">deepHPI &bull; HuCoPIA &bull; TritiKBdb</span>
            </div>
            <h3 className="font-display font-bold text-slate-900 text-lg">
              Systems Biology &amp; Interaction Networks
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Intra- and inter-species protein–protein interaction networks integrated with expression, metabolic
              pathway, and regulatory layers to uncover candidate hubs, host co-factors, and stress or disease mechanisms
              across plant, microbial, animal, and human systems.
            </p>
            <div className="text-xs font-mono text-indigo-700 pt-2 flex flex-wrap gap-2">
              <span className="bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">Interactomics</span>
              <span className="bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">Network Integration</span>
              <span className="bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">Pathway Modeling</span>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="card-colorful p-7 space-y-3.5 border-l-4 border-l-[#ff671f]">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded bg-orange-100 text-[#e65100] text-xs font-mono font-bold">
                PILLAR 04
              </span>
              <span className="text-xs font-mono text-slate-400">19 Web Resources &bull; 10 Tools</span>
            </div>
            <h3 className="font-display font-bold text-slate-900 text-lg">
              Web Servers, Databases &amp; Reproducible Software
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Public prediction servers, curated genomic and host–pathogen databases, and containerized Nextflow DSL2 and
              Python packages built to FAIR standards—accessed by more than 24,000 researchers across 140+ countries.
            </p>
            <div className="text-xs font-mono text-[#e65100] pt-2 flex flex-wrap gap-2">
              <span className="bg-orange-50 px-2 py-0.5 rounded border border-orange-200">19 Web Resources</span>
              <span className="bg-orange-50 px-2 py-0.5 rounded border border-orange-200">10 Software Tools</span>
              <span className="bg-orange-50 px-2 py-0.5 rounded border border-orange-200">24,000+ Global Users</span>
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED METHODOLOGICAL TRAJECTORY & RESEARCH LEADERSHIP */}
      <section className="card-colorful p-8 md:p-12 space-y-6 bg-gradient-to-br from-white via-sky-50/40 to-blue-50/30">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
            <span className="w-2.5 h-1 rounded bg-sky-500" />
            Research Vision &bull; Methodological Trajectory &bull; Open Science
          </div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-slate-900">
            Connecting genomic variation, molecular function, and biological networks.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 text-slate-600 leading-relaxed text-sm md:text-base">
          <div className="space-y-4">
            <p>
              My research trajectory connects sequence-level modeling with multi-omics and proteome-scale network
              analysis. To automate variant and transcriptome workflows, I developed{" "}
              <strong className="text-slate-900 font-semibold">SNVguru</strong> (adopted by 50+ research groups),{" "}
              <strong className="text-slate-900 font-semibold">pySeqRNA</strong> (500+ users), and{" "}
              <strong className="text-slate-900 font-semibold">miPyRNA</strong>. In sequence-based machine learning, I
              developed <strong className="text-slate-900 font-semibold">deepNEC</strong> and{" "}
              <strong className="text-slate-900 font-semibold">deepNEC 2.0</strong> for alignment-free hierarchical
              enzyme prediction, <strong className="text-slate-900 font-semibold">PRGminer</strong> for resistance-gene
              classification, and <strong className="text-slate-900 font-semibold">AtSubP-2.0</strong> and{" "}
              <strong className="text-slate-900 font-semibold">RSLpred2</strong> for proteome-wide subcellular
              localization.
            </p>
            <p>
              At the systems level, I built deep learning frameworks and comparative interactome resources—including{" "}
              <strong className="text-slate-900 font-semibold">deepHPI</strong>,{" "}
              <strong className="text-slate-900 font-semibold">HuCoPIA</strong>,{" "}
              <strong className="text-slate-900 font-semibold">HuPoxNET</strong>,{" "}
              <strong className="text-slate-900 font-semibold">TritiKBdb</strong>, and{" "}
              <strong className="text-slate-900 font-semibold">GreeningDB</strong>—as part of{" "}
              <strong className="text-slate-900 font-semibold">10 software packages and 19 web resources</strong>{" "}
              accessed by 24,000+ users across 140+ countries.
            </p>
          </div>

          <div className="space-y-4">
            <p>
              In comparative and pathogen genomics, I pair containerized Nextflow and Python workflows (
              <strong className="text-slate-900 font-semibold">MetaNextViro</strong>,{" "}
              <strong className="text-slate-900 font-semibold">PyVirSeq</strong>,{" "}
              <strong className="text-slate-900 font-semibold">CodonAdaptPy</strong>) with evolutionary and
              phylodynamic modeling—including leading whole-genome characterization of 91 emerging avian
              metapneumovirus genomes across subtypes A and B as first and co-corresponding author alongside studies in
              crops, microbes, livestock, and human disease.
            </p>
            <div className="border-l-2 border-sky-500 pl-4 py-2 bg-sky-50/70 rounded-r-lg text-slate-800 text-xs md:text-sm font-medium">
              &ldquo;Across biological systems, my program emphasizes rigorous homology-aware evaluation, explicit
              uncertainty calibration, and clearly distinguishing computational predictions from experimentally
              established functions.&rdquo;
            </div>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono font-bold">
              <Link href="/research-grants/" className="text-sky-700 hover:text-sky-900 underline underline-offset-4">
                View Awarded Grants ({profile.metrics.grantsFunding}) &rarr;
              </Link>
              <Link href="/software-tools/" className="text-teal-700 hover:text-teal-900 underline underline-offset-4">
                Explore 10 Tools &amp; 19 Web Resources &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION TIMELINE & AWARDS SECTION */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-sky-100 pb-3 gap-2">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
              <span className="w-2.5 h-1 rounded bg-sky-500" />
              Academic Credentials &bull; Formal Training &amp; Honors
            </div>
            <h2 className="text-2xl font-display font-bold text-slate-900 mt-1">
              Education, Academic Trajectory &amp; Honors
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-500">
            Utah State University &bull; Punjabi University &bull; Kurukshetra University
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Education Timeline (Col 7) */}
          <div className="lg:col-span-7 card-colorful p-7 md:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-sky-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sky-600" />
                <h3 className="font-display font-bold text-slate-900 text-lg">
                  Education &amp; Academic Timeline
                </h3>
              </div>
              <span className="text-xs font-mono text-slate-400">2005 – 2024</span>
            </div>

            <div className="relative pl-6 space-y-7 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-sky-200">
              {eduAwards.education.map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Node */}
                  <div className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white bg-sky-600 shadow-sm group-hover:scale-125 transition" />

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-sky-100 text-sky-800">
                        {item.badge}
                      </span>
                      <span className="text-xs font-mono text-slate-500 font-medium">
                        {item.period}
                      </span>
                    </div>

                    <h4 className="font-display font-bold text-slate-900 text-base leading-snug">
                      {item.degree}
                    </h4>

                    <div className="text-xs font-mono text-sky-800 font-semibold">
                      {item.institution} &bull; <span className="text-slate-500 font-normal">{item.location}</span>
                    </div>

                    {item.department && (
                      <div className="text-xs text-slate-500 font-mono">
                        {item.department}
                      </div>
                    )}

                    {item.subjects && (
                      <div className="text-xs text-slate-600 font-medium">
                        Subjects: {item.subjects}
                      </div>
                    )}

                    {item.thesis && (
                      <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 mt-2 leading-relaxed">
                        <span className="font-mono font-bold text-slate-700 text-[11px] block mb-0.5">
                          {item.degree.includes("Ph.D.") ? "Doctoral Dissertation:" : "Master's Thesis:"}
                        </span>
                        <span className="italic font-normal">&ldquo;{item.thesis}&rdquo;</span>
                        {item.advisor && (
                          <span className="block mt-1 font-mono text-[11px] text-sky-700 font-medium">
                            Advisor: {item.advisor}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Awards & Honors + Media Recognition (Col 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Awards Card */}
            <div className="card-colorful p-7 space-y-5 bg-gradient-to-br from-white via-amber-50/20 to-sky-50/30 border-2 border-amber-200/80">
              <div className="flex items-center justify-between border-b border-amber-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff671f]" />
                  <h3 className="font-display font-bold text-slate-900 text-lg">
                    Honors &amp; Awards
                  </h3>
                </div>
                <span className="text-xs font-mono text-amber-800 font-bold bg-amber-100/70 px-2 py-0.5 rounded">
                  Research Honors
                </span>
              </div>

              <div className="space-y-3.5">
                {eduAwards.awards.map((award, idx) => (
                  <div
                    key={idx}
                    className={`p-3.5 rounded-xl border transition ${
                      award.highlight
                        ? "bg-amber-50/50 border-amber-200 shadow-2xs"
                        : "bg-white border-slate-100"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                      <span className="font-bold text-[#e65100]">{award.level}</span>
                      <span className="text-slate-400 font-medium">{award.year}</span>
                    </div>
                    <h4 className="font-display font-bold text-slate-900 text-sm leading-snug">
                      {award.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                      {award.institution}
                    </p>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {award.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Media & Press Features */}
            <div className="card-colorful p-6 space-y-3 bg-gradient-to-br from-white via-sky-50/30 to-blue-50/40">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-500" />
                <h4 className="font-display font-bold text-slate-900 text-sm">
                  Media &amp; Institutional Press
                </h4>
              </div>
              <div className="space-y-2 text-xs">
                {eduAwards.media.map((m, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-white border border-sky-100 space-y-0.5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-sky-700">
                      <span className="font-bold">{m.outlet} ({m.year})</span>
                      <span className="text-slate-400">{m.institution}</span>
                    </div>
                    <div className="font-medium text-slate-800 text-xs">&ldquo;{m.title}&rdquo;</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BIOINFORMATICS TECHNICAL GUIDES & METHODOLOGICAL INSIGHTS */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-sky-100 pb-3 gap-2">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
              <span className="w-2.5 h-1 rounded bg-[#ff671f]" />
              Bioinformatics Technical Guides &bull; Hands-on Protocols
            </div>
            <h2 className="text-2xl font-display font-bold text-slate-900 mt-1">
              Methodological Deep Dives &amp; Computational Insights
            </h2>
          </div>
          <Link
            href="/blog/"
            className="text-xs font-mono font-bold text-[#e65100] hover:text-[#b23b00] flex items-center gap-1 hover:underline"
          >
            <span>Browse All {articles.length} Technical Guides</span> &rarr;
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.slice(0, 3).map((article) => (
            <div
              key={article.slug}
              className="card-colorful p-6 flex flex-col justify-between space-y-4 hover:border-sky-300 transition group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="px-2.5 py-0.5 rounded-md bg-sky-50 text-sky-800 font-bold border border-sky-100">
                    {article.category}
                  </span>
                  <span className="text-slate-400 font-medium">{article.readTime}</span>
                </div>
                <h3 className="font-display font-bold text-slate-900 text-base leading-snug group-hover:text-sky-700 transition">
                  <Link href={`/blog/${article.slug}/`} className="text-decoration-none text-current">
                    {article.title}
                  </Link>
                </h3>
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5 text-[11px] font-mono text-slate-500">
                  {article.tags.slice(0, 2).map((t) => (
                    <span key={t} className="bg-slate-50 px-2 py-0.5 rounded border border-slate-200/60">
                      #{t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/blog/${article.slug}/`}
                  className="text-xs font-mono font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1 group-hover:translate-x-0.5 transition"
                >
                  <span>Read</span> &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TEACHING, COURSEWORK & COMPUTATIONAL MENTORING */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-sky-100 pb-3 gap-2">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
              <span className="w-2.5 h-1 rounded bg-[#138808]" />
              Pedagogy &amp; Education &bull; 7 Formal University Courses &bull; National Curriculum Design
            </div>
            <h2 className="text-2xl font-display font-bold text-slate-900 mt-1">
              Teaching, Coursework &amp; Computational Mentoring
            </h2>
          </div>
          <Link
            href="/teaching/"
            className="text-xs font-mono font-bold text-[#138808] hover:text-[#0d6006] flex items-center gap-1 hover:underline"
          >
            <span>Explore Full Teaching Dossier</span> &rarr;
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Core Courses Card */}
          <div className="lg:col-span-8 card-colorful p-7 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-slate-900 text-base">
                Featured University Curricula
              </span>
              <span className="text-xs font-mono text-slate-400">USU &bull; PAU</span>
            </div>

            <div className="space-y-4">
              {teaching.courses.slice(0, 3).map((course, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-gradient-to-r from-sky-50/60 to-white border border-sky-100/90 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-800 text-xs font-mono font-bold">
                      {course.code}
                    </span>
                    <span className="text-xs font-mono text-slate-500">
                      {course.institution} &bull; {course.term}
                    </span>
                  </div>
                  <h4 className="font-display font-bold text-slate-900 text-sm">
                    {course.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <Link
                href="/teaching/"
                className="text-xs font-mono font-bold text-sky-700 hover:text-sky-900 flex items-center gap-1 hover:underline"
              >
                <span>View all 7 courses, ICAR curriculum design &amp; service</span> &rarr;
              </Link>
            </div>
          </div>

          {/* Mentoring & Philosophy Card */}
          <div className="lg:col-span-4 card-colorful p-7 flex flex-col justify-between space-y-5 bg-gradient-to-br from-white via-emerald-50/30 to-sky-50/40 border-2 border-emerald-100">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100/70 text-[#138808] text-xs font-mono font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#138808]" />
                Pedagogical Philosophy
              </div>
              <h3 className="font-display font-bold text-slate-900 text-base leading-snug">
                Biological Reasoning, Reproducible Workflows &amp; Trainee Ownership
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {teaching.philosophy.summary}
              </p>

              <div className="space-y-2 pt-2 border-t border-emerald-100/80 font-mono text-xs">
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Research Mentoring</span>
                  <span className="font-bold text-slate-900">Ph.D., Postdoc, M.S. &amp; B.S.</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <span className="text-slate-500">Formal Curricula</span>
                  <span className="font-bold text-slate-900">7 Courses + 8 ICAR Syllabi</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-slate-500">Invited Training</span>
                  <span className="font-bold text-[#138808]">15 Lectures &bull; Linux/NGS/ML</span>
                </div>
              </div>
            </div>

            <Link
              href="/teaching/"
              className="w-full py-2.5 rounded-xl bg-white hover:bg-emerald-50 text-[#138808] border border-emerald-300 font-semibold text-xs transition flex items-center justify-center gap-1.5 shadow-xs text-decoration-none mt-4"
            >
              <span>Explore Teaching Dossier</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
