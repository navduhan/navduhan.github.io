import articles from "@/data/blog.json";
import BlogClient from "@/components/BlogClient";

export const metadata = {
  title: "Technical Notes",
  description:
    "Methodological notes on intra-host viral variant calling, modular Nextflow DSL2 workflows, protein sequence classification, and bulk RNA-seq generalized linear models.",
};

export default function BlogPage() {
  return (
    <main className="max-w-5xl mx-auto px-5 py-10 md:py-12 space-y-8">
      <header className="space-y-2.5 border-b border-[#E2E8F0] pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
          Technical Notes &amp; Tutorials
        </h1>
        <p className="text-[15px] text-[#334155] max-w-3xl leading-relaxed">
          Methodological notes and code examples covering sub-consensus viral variant filtering, containerized Nextflow
          DSL2 pipelines, hierarchical enzyme classification, and count-based RNA-seq modeling.
        </p>
      </header>

      <BlogClient articles={articles} />
    </main>
  );
}
