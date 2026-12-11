import tools from "@/data/tools.json";
import PipelineTerminal from "@/components/PipelineTerminal";
import WebServersCatalog from "@/components/WebServersCatalog";

export const metadata = {
  title: "Software & Databases",
  description:
    "Open-source bioinformatics Python packages, Nextflow DSL2 workflows, biological databases, and web prediction servers developed by Naveen Duhan.",
};

export default function SoftwareToolsPage() {
  return (
    <main className="max-w-5xl mx-auto px-5 py-10 md:py-12 space-y-12">
      {/* Page Header */}
      <header className="space-y-3 border-b border-[#E2E8F0] pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
          Software &amp; Databases
        </h1>
        <p className="text-[15.5px] text-[#334155] max-w-3xl leading-relaxed">
          Open-source command-line packages, containerized Nextflow workflows, curated genomic and host–pathogen
          databases, and web prediction servers.
        </p>
      </header>

      {/* Command-Line Quick Start Examples (PySeqRNA light code-box style) */}
      <PipelineTerminal />

      {/* Open-Source Software Packages (2-column grid matching PySeqRNA cards) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
          <h2 className="text-xl font-bold text-[#0F172A]">
            Open-Source Software Packages ({tools.packages.length})
          </h2>
          <span className="text-[13px] font-mono text-[#475569]">
            GitHub &middot; Zenodo &middot; Bioconda / PyPI
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {tools.packages.map((pkg) => (
            <div key={pkg.name} className="academic-card p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-[16px] font-bold text-[#0F172A]">
                    {pkg.name}
                  </h3>
                  <span className="mono-pill shrink-0">{pkg.type}</span>
                </div>
                <p className="text-[14px] text-[#334155] leading-relaxed">
                  {pkg.summary}
                </p>
                <div className="text-[12.5px] font-mono text-[#475569]">
                  {pkg.stack}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-[13px]">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={pkg.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="academic-link"
                  >
                    GitHub &#8599;
                  </a>
                  {pkg.webserver && (
                    <a
                      href={pkg.webserver}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="academic-link"
                    >
                      Web Server &#8599;
                    </a>
                  )}
                </div>

                {pkg.doi && pkg.doi.startsWith("10.") && (
                  <a
                    href={pkg.doiHref || `https://doi.org/${pkg.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] font-mono text-[#475569] hover:text-[#2980B9] hover:underline"
                    title={pkg.doiLabel || "DOI"}
                  >
                    {pkg.doiLabel ? `${pkg.doiLabel}: ` : "DOI: "}
                    {pkg.doi}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Biological Databases & Web Servers */}
      <div id="databases" className="scroll-mt-20">
        <WebServersCatalog webServers={tools.webServers} />
      </div>
    </main>
  );
}
