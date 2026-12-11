import teaching from "@/data/teaching.json";

export const metadata = {
  title: "Teaching & Service",
  description:
    "University courses taught at Utah State University and Punjab Agricultural University, curriculum development, hands-on bioinformatics workshops, research mentoring, and journal peer review.",
};

export default function TeachingPage() {
  return (
    <main className="max-w-5xl mx-auto px-5 py-10 md:py-12 space-y-12">
      {/* Page Header */}
      <header className="space-y-3 border-b border-[#E2E8F0] pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
          Teaching, Mentoring &amp; Academic Service
        </h1>
        <p className="text-[15.5px] text-[#334155] max-w-3xl leading-relaxed">
          University coursework, curriculum design, practical command-line workshops, trainee research mentoring, and
          journal peer review.
        </p>
      </header>

      {/* Teaching Approach */}
      <section className="space-y-4">
        <div className="border-b border-[#E2E8F0] pb-2.5">
          <h2 className="text-xl font-bold text-[#0F172A]">{teaching.philosophy.title}</h2>
        </div>
        <p className="text-[14.5px] text-[#1E293B] leading-relaxed max-w-4xl">
          {teaching.philosophy.summary}
        </p>

        <div className="grid md:grid-cols-3 gap-4 pt-1">
          {teaching.philosophy.pillars.map((item, idx) => (
            <div key={idx} className="academic-card p-5 space-y-2">
              <h3 className="text-[15px] font-bold text-[#0F172A]">{item.title}</h3>
              <p className="text-[13.5px] text-[#334155] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* University Courses Taught */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
          <h2 className="text-xl font-bold text-[#0F172A]">
            University Courses ({teaching.courses.length})
          </h2>
          <span className="text-[13px] font-mono text-[#475569]">
            Utah State University &middot; Punjab Agricultural University
          </span>
        </div>

        <div className="academic-card divide-y divide-[#E2E8F0]">
          {teaching.courses.map((course) => (
            <div key={course.code} className="p-5 space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="mono-pill font-semibold">{course.code}</span>
                  <h3 className="text-[16px] font-bold text-[#0F172A]">{course.title}</h3>
                </div>
                <span className="text-[12.5px] font-mono text-[#475569]">
                  {course.institution} &middot; {course.term}
                </span>
              </div>

              <div className="text-[13px] text-[#475569]">
                {course.level} &middot; {course.role}
              </div>

              <p className="text-[14px] text-[#334155] leading-relaxed">{course.description}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {course.topics.map((topic, i) => (
                  <span key={i} className="mono-pill">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum Development */}
      {teaching.curriculumDevelopment && (
        <section className="space-y-4">
          <div className="border-b border-[#E2E8F0] pb-2.5">
            <h2 className="text-xl font-bold text-[#0F172A]">Curriculum Development &amp; Lab Manual</h2>
          </div>

          <div className="academic-card p-5 space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[15.5px] font-bold text-[#0F172A]">
                {teaching.curriculumDevelopment.title}
              </h3>
              <span className="text-[12.5px] font-mono text-[#475569]">
                {teaching.curriculumDevelopment.period}
              </span>
            </div>
            <div className="text-[13.5px] font-medium text-[#334155]">
              {teaching.curriculumDevelopment.institution}
            </div>
            <p className="text-[14px] text-[#334155] leading-relaxed pt-1">
              {teaching.curriculumDevelopment.description}
            </p>
          </div>
        </section>
      )}

      {/* Technical Workshops & Research Mentoring */}
      <section className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <div className="border-b border-[#E2E8F0] pb-2.5">
            <h2 className="text-xl font-bold text-[#0F172A]">Short Courses &amp; Workshops</h2>
          </div>
          <div className="space-y-3">
            {teaching.workshops.map((ws, idx) => (
              <div key={idx} className="academic-card p-4 space-y-1.5">
                <h3 className="text-[15px] font-bold text-[#0F172A]">{ws.title}</h3>
                <p className="text-[13.5px] text-[#334155] leading-relaxed">{ws.description}</p>
                <div className="text-[12px] font-mono text-[#475569] pt-1">{ws.stack}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="border-b border-[#E2E8F0] pb-2.5">
            <h2 className="text-xl font-bold text-[#0F172A]">Research Mentoring</h2>
          </div>
          <div className="academic-card divide-y divide-[#E2E8F0]">
            {teaching.mentoring.map((item, idx) => (
              <div key={idx} className="p-4 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[14.5px] font-semibold text-[#0F172A]">{item.role}</span>
                  <span className="text-[12.5px] font-mono text-[#475569]">{item.period}</span>
                </div>
                <div className="text-[13px] font-medium text-[#334155]">{item.institution}</div>
                <p className="text-[13.5px] text-[#475569] leading-relaxed pt-0.5">{item.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Peer Review & Academic Service */}
      {teaching.service && (
        <section className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <div className="border-b border-[#E2E8F0] pb-2.5">
              <h2 className="text-xl font-bold text-[#0F172A]">Ad Hoc Journal Peer Review</h2>
            </div>
            <div className="academic-card p-5">
              <ul className="space-y-1.5 text-[14px] text-[#1E293B] list-disc pl-5">
                {teaching.service.journalsReviewed.map((journal) => (
                  <li key={journal}>
                    <em>{journal}</em>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="border-b border-[#E2E8F0] pb-2.5">
              <h2 className="text-xl font-bold text-[#0F172A]">Academic Service &amp; Invited Training</h2>
            </div>
            <div className="academic-card divide-y divide-[#E2E8F0]">
              {teaching.service.roles.map((role, idx) => (
                <div key={idx} className="p-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <div className="text-[14.5px] font-semibold text-[#0F172A]">{role.title}</div>
                    <div className="text-[13px] text-[#475569]">{role.org}</div>
                  </div>
                  <span className="text-[12.5px] font-mono text-[#475569] shrink-0">{role.period}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
