import "@/styles/globals.css";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import profile from "@/data/profile.json";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://naveenduhan.com"),
  title: {
    default: "Dr. Naveen Duhan — Computational Biologist & Bioinformatician",
    template: "%s | Dr. Naveen Duhan",
  },
  description:
    "Academic portfolio of Dr. Naveen Duhan, Ph.D. — Computational Biologist developing reproducible genomics & multi-omics workflows, sequence-based machine learning models, interaction networks, and 29 open software tools and web servers used by 24,000+ researchers worldwide.",
  keywords: [
    "Naveen Duhan",
    "Computational Biologist",
    "Bioinformatics",
    "Multi-Omics",
    "Machine Learning in Genomics",
    "Protein Language Models",
    "Host-Pathogen Interactomics",
    "Systems Biology",
    "Nextflow",
    "pySeqRNA",
    "deepNEC",
    "PRGminer",
    "AtSubP-2.0",
    "RSLpred2",
    "deepHPI",
  ],
  authors: [{ name: "Naveen Duhan, Ph.D.", url: "https://naveenduhan.com" }],
  openGraph: {
    title: "Dr. Naveen Duhan — Computational Biologist & Bioinformatician",
    description:
      "Computational genomics, machine learning for molecular function, systems biology networks, and 10 software tools + 19 web resources serving 24,000+ researchers across 140+ countries.",
    url: "https://naveenduhan.com",
    siteName: "Dr. Naveen Duhan",
    images: [
      {
        url: "/naveen_duhan_portrait.png",
        width: 512,
        height: 512,
        alt: "Dr. Naveen Duhan",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Dr. Naveen Duhan — Computational Biologist & Bioinformatician",
    description:
      "Genomics & multi-omics workflows, deep learning predictors, interaction networks, and open bioinformatics infrastructure.",
    images: ["/naveen_duhan_portrait.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({ children }) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Naveen Duhan",
    honorificPrefix: "Dr.",
    honorificSuffix: "Ph.D.",
    jobTitle: "Computational Biologist",
    url: "https://naveenduhan.com",
    email: `mailto:${profile.email}`,
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "Utah State University" },
      { "@type": "CollegeOrUniversity", name: "Punjabi University" },
      { "@type": "CollegeOrUniversity", name: "Kurukshetra University" },
    ],
    sameAs: [
      profile.googleScholar,
      profile.github,
      `https://orcid.org/${profile.orcid}`,
      profile.researchGate,
      profile.linkedin,
    ],
  };

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased text-slate-900 bg-[#f3f8fd] selection:bg-sky-200 selection:text-sky-950">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
