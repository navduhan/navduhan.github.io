import Link from "next/link";
import { notFound } from "next/navigation";
import articles from "@/data/blog.json";

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return { title: "Note Not Found" };

  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto px-5 py-10 md:py-12 space-y-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-[13px] text-[#475569]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[#2980B9]">
          Home
        </Link>
        <span>/</span>
        <Link href="/blog/" className="hover:text-[#2980B9]">
          Technical Notes
        </Link>
        <span>/</span>
        <span className="text-[#0F172A] font-medium truncate max-w-xs">{article.category}</span>
      </nav>

      {/* Header */}
      <header className="space-y-4 border-b border-[#E2E8F0] pb-7">
        <div className="flex flex-wrap items-center gap-2.5 text-[12.5px] font-mono text-[#475569]">
          <span className="mono-pill">{article.category}</span>
          <span>&middot;</span>
          <span>{article.date}</span>
          <span>&middot;</span>
          <span>{article.readTime}</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] leading-snug">
          {article.title}
        </h1>

        <p className="text-[16px] text-[#334155] leading-relaxed">{article.lead}</p>

        <div className="text-[13.5px] text-[#475569] pt-1">
          By <strong className="text-[#0F172A] font-semibold">Naveen Duhan, Ph.D.</strong>
        </div>
      </header>

      {/* Body Sections */}
      <div className="space-y-10 text-[#1E293B] leading-relaxed">
        {article.sections.map((section, idx) => (
          <section key={idx} className="space-y-4">
            <h2 className="text-xl font-bold text-[#0F172A] pt-2">{section.heading}</h2>

            <div className="space-y-3.5 text-[15px] text-[#1E293B] leading-relaxed">
              {section.content.split("\n\n").map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>

            {/* Clean Academic Note / Callout */}
            {section.callout && (
              <div className="p-4 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] border-l-3 border-l-[#2980B9] space-y-1 my-4">
                <div className="font-semibold text-[14px] text-[#0F172A]">
                  {section.callout.title}
                </div>
                <p className="text-[13.5px] text-[#334155] leading-relaxed">
                  {section.callout.text}
                </p>
              </div>
            )}

            {/* Mathematical Formula Box (light PySeqRNA code-box style) */}
            {section.formula && (
              <div className="code-box my-4">
                <div className="code-box-header">
                  <span className="text-[12.5px] font-semibold text-[#0F172A]">
                    {section.formula.title || "Formulation"}
                  </span>
                </div>
                <div className="p-4 space-y-2">
                  <div className="font-mono text-[13px] text-[#0F172A] overflow-x-auto">
                    <code>{section.formula.latex}</code>
                  </div>
                  {section.formula.explanation && (
                    <p className="text-[13px] text-[#475569] leading-relaxed pt-1 border-t border-[#E2E8F0]">
                      {section.formula.explanation}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Clean Academic Table */}
            {section.table && (
              <div className="my-5 overflow-hidden rounded-md border border-[#E2E8F0] bg-white">
                {section.table.caption && (
                  <div className="bg-[#F8FAFC] px-4 py-2.5 text-[12.5px] font-semibold text-[#0F172A] border-b border-[#E2E8F0]">
                    {section.table.caption}
                  </div>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[13px]">
                    <thead className="bg-[#EEF2F5] text-[#0F172A] font-semibold border-b border-[#D8E0E8]">
                      <tr>
                        {section.table.headers.map((h, hIdx) => (
                          <th key={hIdx} className="px-3.5 py-2.5 whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0] text-[#334155]">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#F8FAFC]">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2.5 ${
                                cIdx === 0 ? "font-medium text-[#0F172A] font-mono text-[12.5px]" : ""
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Source Code Block (PySeqRNA light code-box style) */}
            {section.code && (
              <div className="code-box my-4">
                <div className="code-box-header">
                  <span className="text-[12px] font-semibold text-[#0F172A]">Code Example</span>
                </div>
                <pre className="p-4 text-[13px] font-mono text-[#0F172A] overflow-x-auto leading-relaxed">
                  <code>{section.code}</code>
                </pre>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Summary Points */}
      {article.takeaways && article.takeaways.length > 0 && (
        <section className="academic-card p-5 bg-[#F8FAFC] space-y-2.5">
          <h2 className="text-[16px] font-bold text-[#0F172A]">Summary Points</h2>
          <ul className="space-y-1.5 text-[14px] text-[#334155] list-disc pl-5 leading-relaxed">
            {article.takeaways.map((item, tIdx) => (
              <li key={tIdx}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Peer-Reviewed References (Crossref Verified) */}
      {article.references && article.references.length > 0 && (
        <section className="pt-6 border-t border-[#E2E8F0] space-y-3">
          <h2 className="text-[16px] font-bold text-[#0F172A]">References</h2>
          <ol className="list-decimal pl-5 space-y-2 text-[13.5px] text-[#334155]">
            {article.references.map((ref, rIdx) => (
              <li key={rIdx} className="leading-relaxed">
                <span>{ref.citation}</span>
                {ref.doi && /^10\.\d{4,9}\//.test(ref.doi) && (
                  <a
                    href={`https://doi.org/${ref.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[12.5px] academic-link ml-2"
                  >
                    https://doi.org/{ref.doi}
                  </a>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Back Link */}
      <div className="pt-4 border-t border-[#E2E8F0]">
        <Link href="/blog/" className="btn-academic-neutral">
          &larr; Back to Technical Notes
        </Link>
      </div>
    </article>
  );
}
