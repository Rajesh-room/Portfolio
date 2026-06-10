import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rajesh Kumar Shah | Portfolio",
  description:
    "Professional portfolio of Rajesh Kumar Shah – Civil Engineer, Interior Design Professional, Project Manager, and Service Innovation & Design Student.",
  keywords: [
    "Rajesh Kumar Shah",
    "Civil Engineer",
    "Interior Design",
    "Project Manager",
    "Portfolio",
    "Finland",
  ],
  authors: [{ name: "Rajesh Kumar Shah" }],
  openGraph: {
    title: "Rajesh Kumar Shah | Portfolio",
    description:
      "Professional portfolio showcasing expertise in Civil Engineering, Interior Design, Project Management, and Strategic Development.",
    type: "website",
    locale: "en_US",
    url: "https://rajeshkumarshah.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rajesh Kumar Shah | Portfolio",
    description: "Professional portfolio of Rajesh Kumar Shah.",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rajesh Kumar Shah",
  jobTitle: "Civil Engineer | Interior Design Professional | Project Manager",
  url: "https://rajeshkumarshah.com",
  sameAs: [
    "https://linkedin.com",
    "https://github.com",
    "https://facebook.com",
    "https://instagram.com",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "FI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
