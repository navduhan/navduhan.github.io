import "@/styles/globals.css";
import { Inter, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import profile from "@/data/profile.json";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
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
    default: "Naveen Duhan, Ph.D. — Computational Biology",
    template: "%s | Naveen Duhan, Ph.D.",
  },
  description:
    "Naveen Duhan, Ph.D. — Computational biologist developing sequencing and multi-omics workflows, sequence-based machine learning methods for molecular function, biological interaction networks, and public bioinformatics software and databases.",
  keywords: [
    "Naveen Duhan",
    "Computational Biology",
    "Bioinformatics",
    "Multi-Omics",
    "RNA-Seq",
    "Machine Learning in Genomics",
    "Host-Pathogen Interactomics",
    "pySeqRNA",
    "deepNEC",
    "PRGminer",
    "AtSubP-2.0",
    "RSLpred2",
    "MetaNextViro",
  ],
  authors: [{ name: "Naveen Duhan, Ph.D.", url: "https://naveenduhan.com" }],
  openGraph: {
    title: "Naveen Duhan, Ph.D. — Computational Biology",
    description:
      "Computational genomics and multi-omics workflows, machine learning for protein and gene function, molecular interaction networks, and open bioinformatics software and databases.",
    url: "https://naveenduhan.com",
    siteName: "Naveen Duhan, Ph.D.",
    images: [
      {
        url: "/naveen_duhan_portrait.png",
        width: 512,
        height: 512,
        alt: "Naveen Duhan, Ph.D.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Naveen Duhan, Ph.D. — Computational Biology",
    description:
      "Sequencing and multi-omics workflows, machine learning for molecular function, interaction networks, and bioinformatics software and databases.",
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
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased text-[#1E293B] bg-white selection:bg-[#D6EAF8] selection:text-[#0F2744] flex flex-col min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
