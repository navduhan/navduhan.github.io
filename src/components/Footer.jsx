import Link from "next/link";
import profile from "@/data/profile.json";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E2E8F0] bg-[#F8FAFC] py-8 px-5 text-[13px] text-[#475569]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          &copy; {new Date().getFullYear()} Naveen Duhan, Ph.D. &middot; Computational Biology
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={profile.googleScholar}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2980B9] transition-colors"
          >
            Google Scholar
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2980B9] transition-colors"
          >
            GitHub
          </a>
          <a
            href={`https://orcid.org/${profile.orcid}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2980B9] transition-colors"
          >
            ORCID
          </a>
          <a
            href={profile.researchGate}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2980B9] transition-colors"
          >
            ResearchGate
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#2980B9] transition-colors"
          >
            LinkedIn
          </a>
          <Link href="/contact/" className="hover:text-[#2980B9] transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
