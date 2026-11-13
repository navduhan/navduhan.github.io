"use client";

import { useState } from "react";
import profile from "@/data/profile.json";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const copyPrimaryEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const formattedBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailSubject = subject.trim() || `Research / Collaboration Inquiry from ${name}`;
    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(formattedBody)}`;
    window.location.href = mailtoHref;
    setSubmitted(true);
  };

  const copyInquiryText = () => {
    const fullText = `To: ${profile.email}\nSubject: ${
      subject.trim() || `Research / Collaboration Inquiry from ${name}`
    }\n\n${formattedBody}`;
    navigator.clipboard.writeText(fullText);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2500);
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-12 space-y-12">
      <div className="space-y-3 border-b border-sky-100 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-800">
          <span className="w-2.5 h-1 rounded bg-sky-500" />
          Get In Touch &bull; Collaborations, Academic Inquiries &amp; Mentorship
        </div>
        <h1 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900">
          Contact, CV &amp; Mentoring
        </h1>
        <p className="text-slate-600 max-w-3xl leading-relaxed">
          I welcome inquiries regarding computational biology collaborations, prospective graduate and undergraduate
          research opportunities, software and database resources, and academic invitations.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Direct Contact Info & CV Download */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card-colorful p-7 space-y-4">
            <h3 className="font-display font-bold text-slate-900 text-lg">Direct Contact &amp; Profiles</h3>

            <div className="text-sm text-slate-600 space-y-1.5">
              <p className="font-bold text-slate-900 text-base">
                {profile.name}, {profile.degree}
              </p>
              <p className="text-sky-800 font-semibold">{profile.title}</p>
              <div className="pt-2 text-xs text-slate-500 font-mono space-y-0.5">
                <p className="text-slate-700 font-medium">{profile.institutionalRole}</p>
                <p>{profile.department}</p>
                <p>{profile.university}</p>
                <p>
                  <span className="font-semibold text-slate-700">Office:</span> {profile.office}
                </p>
                <p>
                  <span className="font-semibold text-slate-700">Mailing:</span> {profile.mailingAddress},{" "}
                  {profile.location}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-sky-100 space-y-2.5 text-xs font-mono">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sky-800">
                <div className="flex items-center gap-2">
                  <span className="font-bold">Email:</span>
                  <a href={`mailto:${profile.email}`} className="hover:underline font-semibold">
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyPrimaryEmail}
                  className="px-2 py-0.5 rounded bg-sky-50 hover:bg-sky-100 border border-sky-200 text-[11px] font-bold text-sky-800 transition"
                >
                  {copiedEmail ? "✓ Copied" : "Copy"}
                </button>
              </div>
              {profile.institutionalEmail && (
                <div className="flex items-center gap-2 text-slate-600">
                  <span className="font-bold">Work Email:</span>
                  <a href={`mailto:${profile.institutionalEmail}`} className="hover:underline">
                    {profile.institutionalEmail}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-2 text-slate-700">
                <span className="font-bold text-sky-800">Phone:</span>
                <a
                  href={`tel:${profile.phone.replace(/[^0-9]/g, "")}`}
                  className="hover:underline font-semibold text-slate-900"
                >
                  {profile.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <span className="font-bold">Scholar:</span>
                <a
                  href={profile.googleScholar}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 hover:underline"
                >
                  Google Scholar Profile &rarr;
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <span className="font-bold">GitHub:</span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 hover:underline"
                >
                  @navduhan
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <span className="font-bold">ORCID:</span>
                <a
                  href={`https://orcid.org/${profile.orcid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 hover:underline"
                >
                  {profile.orcid}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <span className="font-bold">ResearchGate:</span>
                <a
                  href={profile.researchGate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 hover:underline"
                >
                  Naveen-Duhan
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <span className="font-bold">LinkedIn:</span>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-700 hover:underline"
                >
                  in/navduhan
                </a>
              </div>
            </div>
          </div>

          <div className="p-7 rounded-2xl bg-gradient-to-br from-sky-700 via-sky-800 to-cyan-800 text-white space-y-3.5 shadow-xl">
            <h4 className="font-display font-bold text-xl">Curriculum Vitae (PDF)</h4>
            <p className="text-xs text-sky-100 leading-relaxed">
              Complete academic CV detailing {profile.metrics.publications} scholarly works ({profile.metrics.citations}{" "}
              citations, h-index {profile.metrics.hIndex}), {profile.metrics.grantsFunding} in awarded research grants,{" "}
              {profile.metrics.softwarePackages} software tools, {profile.metrics.webServers} web resources, and
              teaching and service records.
            </p>
            <a
              href="/Naveen_Duhan_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-sky-900 font-bold text-xs hover:bg-sky-50 transition shadow-md"
            >
              <span>Download Naveen_Duhan_CV.pdf</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* Mentoring Statement & Collaboration Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="card-colorful p-8 space-y-5">
            <h3 className="font-display font-bold text-slate-900 text-xl">
              Research Collaboration &amp; Trainee Mentorship
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              My research spans high-throughput sequencing and multi-omics workflows, sequence-based machine learning
              for protein and gene function, intra- and inter-species interaction networks, and open web servers and
              curated databases across plant, microbial, animal, viral, and human biology.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              In teaching and mentorship, I have taught seven undergraduate and graduate bioinformatics and
              computational biology courses at Utah State University and Punjab Agricultural University, designed eight
              courses for the ICAR national biotechnology curriculum revision, and mentored Ph.D., postdoctoral, M.S.,
              and undergraduate researchers from foundational Linux workflows to independent scholarly publications.
            </p>

            <div className="pt-4 border-t border-sky-100 space-y-4">
              <h4 className="font-display font-semibold text-slate-900 text-sm">
                Compose a Direct Email Inquiry
              </h4>

              {submitted && (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-mono space-y-2">
                  <div>
                    ✓ Opening your email client addressed to{" "}
                    <a href={`mailto:${profile.email}`} className="font-bold underline">
                      {profile.email}
                    </a>
                    .
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-emerald-700">If your browser did not open a mail draft:</span>
                    <button
                      type="button"
                      onClick={copyInquiryText}
                      className="px-2.5 py-1 rounded bg-white border border-emerald-300 text-emerald-900 font-bold hover:bg-emerald-100 transition"
                    >
                      {copiedMessage ? "✓ Copied Message & Address!" : "Copy Formatted Inquiry"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-2.5 py-1 rounded text-slate-600 hover:underline"
                    >
                      Edit form
                    </button>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3 text-xs font-mono">
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="p-2.5 rounded-lg border border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                    className="p-2.5 rounded-lg border border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject (e.g., Research Collaboration, Prospective Student, Software Question)"
                  className="w-full p-2.5 rounded-lg border border-sky-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-sky-500"
                />

                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Brief outline of your research question, collaboration interest, or training inquiry..."
                  className="w-full p-2.5 rounded-lg border border-sky-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-sky-500"
                />

                <div className="flex flex-wrap items-center gap-3">
                  <button type="submit" className="btn-gradient text-xs py-2 px-5">
                    <span>Open Email Draft &rarr;</span>
                  </button>
                  <span className="text-[11px] font-mono text-slate-400">
                    Sends directly to {profile.email}
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
