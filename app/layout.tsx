import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "John Fredy Morales — Senior AI Developer",
  description:
    "Senior Software Developer with 8+ years of experience. Specializing in AI systems, RAG pipelines, autonomous agents, and full-stack applications. Based in Medellín, Colombia. Open to remote roles.",
  openGraph: {
    title: "John Fredy Morales — Senior AI Developer",
    description:
      "Senior Software Developer specializing in AI systems, RAG pipelines, and full-stack applications. Open to remote senior AI engineering roles.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
