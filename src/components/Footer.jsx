import Link from "next/link";
import profile from "@/data/profile.json";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-sky-100 bg-white py-12 px-6 text-xs text-slate-500">
      <div className="max-w-6xl mx-auto space-y-6 font-mono">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-slate-600 font-medium">
            &copy; {new Date().getFullYear()} Dr. Naveen Duhan &bull; Computational Biologist
          </div>
          <div className="flex flex-wrap justify-center gap-5 text-xs">
            <Link href="/" className="hover:text-sky-700 transition">About</Link>
            <Link href="/research-grants/" className="hover:text-sky-700 transition">Research &amp; Grants</Link>
            <Link href="/software-tools/" className="hover:text-sky-700 transition">Software &amp; Servers</Link>
            <Link href="/publications/" className="hover:text-sky-700 transition">Publications</Link>
            <Link href="/teaching/" className="hover:text-sky-700 transition">Teaching</Link>
            <Link href="/blog/" className="hover:text-sky-700 font-semibold text-sky-700 transition">Technical Guides</Link>
            <Link href="/contact/" className="hover:text-sky-700 transition">Contact</Link>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <div>
            Genomics &bull; Machine Learning &bull; Interaction Networks &bull; Open Bioinformatics Infrastructure
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-slate-500 font-semibold">
            <a
              href={profile.googleScholar}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-700 transition"
            >
              Google Scholar
            </a>
            <span>&bull;</span>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-700 transition"
            >
              GitHub
            </a>
            <span>&bull;</span>
            <a
              href={`https://orcid.org/${profile.orcid}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-700 transition"
            >
              ORCID
            </a>
            <span>&bull;</span>
            <a
              href={profile.researchGate}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-700 transition"
            >
              ResearchGate
            </a>
            <span>&bull;</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-700 transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
