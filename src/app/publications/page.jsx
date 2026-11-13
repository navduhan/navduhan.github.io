import publications from "@/data/publications.json";
import profile from "@/data/profile.json";
import PublicationsList from "@/components/PublicationsList";

export const metadata = {
  title: "Publications — Dr. Naveen Duhan",
  description:
    "Complete list of 34 scholarly works (33 peer-reviewed journal articles and 1 DOI-indexed poster) across computational genomics, machine learning for molecular function, and systems-level interactomics.",
};

export default function PublicationsPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-sky-100 pb-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
            <span className="w-2.5 h-1 rounded bg-sky-500" />
            Scholarly Output &bull; {profile.metrics.publications} Works ({profile.metrics.journalArticles} Articles &amp;{" "}
            {profile.metrics.doiPosters} DOI Poster) &bull; {profile.metrics.citations} Citations &bull; h-index{" "}
            {profile.metrics.hIndex} &bull; i10-index {profile.metrics.i10Index}
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900">
            Publications &amp; Scientific Output
          </h1>
          <p className="text-slate-600 max-w-3xl leading-relaxed">
            Peer-reviewed works in journals including <em>Briefings in Bioinformatics</em>,{" "}
            <em>Frontiers in Plant Science</em>, <em>The Plant Genome</em>, <em>Rice</em>,{" "}
            <em>Frontiers in Cellular and Infection Microbiology</em>, <em>Pathogens</em>, <em>Viruses</em>,{" "}
            <em>BMC Genomics</em>, and <em>Planta</em>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0 text-xs font-mono">
          <a
            href={profile.googleScholar}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold transition inline-flex items-center gap-1.5 shadow-xs"
          >
            <span>Google Scholar Profile</span> &rarr;
          </a>
          <a
            href={`https://orcid.org/${profile.orcid}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-sky-50 text-sky-800 border border-sky-200 font-bold transition inline-flex items-center gap-1.5"
          >
            <span>ORCID</span> &rarr;
          </a>
        </div>
      </div>

      {/* Publications Client with Filter & BibTeX */}
      <PublicationsList publications={publications} />
    </main>
  );
}
