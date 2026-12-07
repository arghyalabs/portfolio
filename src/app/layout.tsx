import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PortfolioProvider } from "@/components/PortfolioContext";
import { ImageLightbox } from "@/components/ImageLightbox";
import { PROFILE, SITE_URL } from "@/data/portfolio";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Arghya Ghosh | Bioinformatics & Computational Biology",
  description:
    "Personal portfolio of Arghya Ghosh, showcasing pharmaceutical sciences, bioinformatics, computational biology, cheminformatics, drug discovery and scientific software development projects.",
  keywords: [
    "Arghya Ghosh",
    "arghyalabs",
    "Bioinformatics",
    "Computational Biology",
    "Pharmaceutical Sciences",
    "Cheminformatics",
    "Drug Discovery",
    "Molecular Docking",
    "Biomedical Research",
    "Scientific Computing",
    "Python",
    "Rust",
    "RDKit",
    "QSAR",
    "Protein Structure Prediction",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  openGraph: {
    title: "Arghya Ghosh | Bioinformatics & Computational Biology",
    description:
      "Bridging Pharmaceutical Sciences and Computational Biology Through Code. Explore 6 scientific repositories, verified QA & research ledger, and academic credentials.",
    url: SITE_URL,
    siteName: "Arghya Ghosh — Computational Monograph",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arghya Ghosh | Bioinformatics & Computational Biology",
    description:
      "Pharmaceutical Sciences × Bioinformatics × Computational Drug Discovery portfolio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: PROFILE.handle,
    url: SITE_URL,
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
    jobTitle: PROFILE.roleTitle,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Howrah",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Maulana Abul Kalam Azad University of Technology (MAKAUT), West Bengal",
    },
    knowsAbout: [
      "Bioinformatics",
      "Computational Biology",
      "Pharmaceutical Sciences",
      "Cheminformatics",
      "Computational Drug Discovery",
      "Python",
      "Rust",
      "RDKit",
    ],
  };

  return (
    <html
      lang="en"
      data-theme="paper"
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('arghya-portfolio-theme');
                  if (t === 'lab-dark' || t === 'paper') {
                    document.documentElement.setAttribute('data-theme', t);
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <PortfolioProvider>
          {children}
          <ImageLightbox />
        </PortfolioProvider>
      </body>
    </html>
  );
}
