import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CGPA Master - Smart College GPA Calculator",
  description:
    "Calculate your CGPA, GPA, target CGPA, and plan your academic improvement with CGPA Master. Modern, fast, and student-friendly.",
  keywords: [
    "CGPA Calculator",
    "GPA Calculator",
    "Student Grade Calculator",
    "Target CGPA Calculator",
    "Grade Converter",
  ],
  authors: [{ name: "CGPA Master" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cgpa-master.vercel.app",
    title: "CGPA Master - Smart College GPA Calculator",
    description:
      "Calculate your CGPA, GPA, target CGPA, and plan your academic improvement with CGPA Master. Modern, fast, and student-friendly.",
    images: [
      {
        url: "https://cgpa-master.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CGPA Master",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CGPA Master - Smart College GPA Calculator",
    description:
      "Calculate your CGPA, GPA, target CGPA, and plan your academic improvement with CGPA Master.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${inter.className} bg-background text-foreground`}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
