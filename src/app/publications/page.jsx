import publications from "@/data/publications.json";
import profile from "@/data/profile.json";
import PublicationsList from "@/components/PublicationsList";

export const metadata = {
  title: "Publications",
  description:
    "Peer-reviewed journal articles and DOI-indexed conference works by Naveen Duhan across computational genomics, sequence-based machine learning, and biological interaction networks.",
};

export default function PublicationsPage() {
  return (
    <main className="max-w-5xl mx-auto px-5 py-10 md:py-12 space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2E8F0] pb-6">
        <div className="space-y-2.5">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">Publications</h1>
          <p className="text-[15px] text-[#334155] max-w-3xl leading-relaxed">
            Peer-reviewed journal articles and conference works across computational genomics, transcriptomics,
            sequence-based machine learning, and host–pathogen interaction networks.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <a
            href={profile.googleScholar}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-academic-primary"
          >
            <span>Google Scholar</span>
            <span aria-hidden="true">&#8599;</span>
          </a>
          <a
            href={`https://orcid.org/${profile.orcid}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-academic-blue-outline"
          >
            <span>ORCID</span>
            <span aria-hidden="true">&#8599;</span>
          </a>
        </div>
      </header>

      <PublicationsList publications={publications} />
    </main>
  );
}
