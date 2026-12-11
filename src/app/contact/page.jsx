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
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const formattedBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailSubject = subject.trim() || `Academic Inquiry from ${name}`;
    const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(formattedBody)}`;
    window.location.href = mailtoHref;
    setSubmitted(true);
  };

  const copyInquiryText = () => {
    const fullText = `To: ${profile.email}\nSubject: ${
      subject.trim() || `Academic Inquiry from ${name}`
    }\n\n${formattedBody}`;
    navigator.clipboard.writeText(fullText);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2000);
  };

  return (
    <main className="max-w-5xl mx-auto px-5 py-10 md:py-12 space-y-10">
      <header className="space-y-2.5 border-b border-[#E2E8F0] pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">Contact</h1>
        <p className="text-[15px] text-[#334155] max-w-3xl leading-relaxed">
          For research collaborations, software or database questions, student inquiries, or academic correspondence,
          please reach out via email.
        </p>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Direct Contact & CV */}
        <div className="lg:col-span-5 space-y-5">
          <div className="academic-card p-6 space-y-4">
            <div>
              <h2 className="text-[17px] font-bold text-[#0F172A]">
                {profile.name}, {profile.degree}
              </h2>
              <p className="text-[14px] text-[#334155] mt-0.5">{profile.institutionalRole}</p>
              <p className="text-[13.5px] text-[#475569]">{profile.department}</p>
              <p className="text-[13.5px] text-[#475569]">{profile.university}</p>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] space-y-2 text-[13.5px] text-[#334155]">
              <div>
                <span className="font-semibold text-[#0F172A]">Office:</span> {profile.office}
              </div>
              <div>
                <span className="font-semibold text-[#0F172A]">Mailing:</span> {profile.mailingAddress},{" "}
                {profile.location}
              </div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-semibold text-[#0F172A]">Email:</span>{" "}
                  <a href={`mailto:${profile.email}`} className="academic-link">
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyPrimaryEmail}
                  className="px-2 py-0.5 rounded border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[12px] text-[#334155] cursor-pointer"
                >
                  {copiedEmail ? "Copied" : "Copy"}
                </button>
              </div>
              {profile.institutionalEmail && (
                <div>
                  <span className="font-semibold text-[#0F172A]">Institutional:</span>{" "}
                  <a href={`mailto:${profile.institutionalEmail}`} className="academic-link">
                    {profile.institutionalEmail}
                  </a>
                </div>
              )}
              <div>
                <span className="font-semibold text-[#0F172A]">Phone:</span>{" "}
                <a href={`tel:${profile.phone.replace(/[^0-9]/g, "")}`} className="hover:underline">
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap gap-3 text-[13px]">
              <a
                href={profile.googleScholar}
                target="_blank"
                rel="noopener noreferrer"
                className="academic-link"
              >
                Google Scholar &#8599;
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="academic-link"
              >
                GitHub &#8599;
              </a>
              <a
                href={`https://orcid.org/${profile.orcid}`}
                target="_blank"
                rel="noopener noreferrer"
                className="academic-link"
              >
                ORCID &#8599;
              </a>
              <a
                href={profile.researchGate}
                target="_blank"
                rel="noopener noreferrer"
                className="academic-link"
              >
                ResearchGate &#8599;
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="academic-link"
              >
                LinkedIn &#8599;
              </a>
            </div>
          </div>

          <div className="academic-card p-6 space-y-3 bg-[#F8FAFC]">
            <h3 className="text-[16px] font-bold text-[#0F172A]">Curriculum Vitae</h3>
            <p className="text-[13.5px] text-[#334155] leading-relaxed">
              Full academic curriculum vitae including education, appointments, publications, software and database
              resources, teaching, and service.
            </p>
            <a
              href="/Naveen_Duhan_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-academic-primary"
            >
              Download CV (PDF)
            </a>
          </div>
        </div>

        {/* Direct Email Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="academic-card p-6 space-y-4">
            <h2 className="text-[17px] font-bold text-[#0F172A]">Send an Email Inquiry</h2>
            <p className="text-[13.5px] text-[#475569] leading-relaxed">
              Submitting this form opens a pre-addressed message to{" "}
              <span className="font-mono text-[#0F172A]">{profile.email}</span> in your default mail client.
            </p>

            {submitted && (
              <div className="p-3.5 rounded-md bg-[#F0F7FC] border border-[#2980B9]/40 text-[#0F2744] text-[13px] space-y-2">
                <div>
                  Opening email draft addressed to{" "}
                  <a href={`mailto:${profile.email}`} className="font-semibold underline">
                    {profile.email}
                  </a>
                  .
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span>If a mail draft did not open automatically:</span>
                  <button
                    type="button"
                    onClick={copyInquiryText}
                    className="px-2.5 py-1 rounded border border-[#CBD5E1] bg-white text-[#0F172A] font-medium cursor-pointer"
                  >
                    {copiedMessage ? "Copied" : "Copy Formatted Message"}
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5 text-[13.5px]">
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  className="p-2.5 rounded-[5px] border border-[#CBD5E1] bg-white text-[#0F172A]"
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="p-2.5 rounded-[5px] border border-[#CBD5E1] bg-white text-[#0F172A]"
                />
              </div>

              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject"
                className="w-full p-2.5 rounded-[5px] border border-[#CBD5E1] bg-white text-[#0F172A]"
              />

              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message"
                className="w-full p-2.5 rounded-[5px] border border-[#CBD5E1] bg-white text-[#0F172A]"
              />

              <button type="submit" className="btn-academic-primary">
                Open Email Draft
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
