import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const description =
  "Senior Full-Stack Engineer with 9+ years modernising legacy SaaS and leading teams across Angular, Java, Go, C# and Node.js. Based in Medellín, open to remote roles worldwide.";

export const metadata: Metadata = {
  metadataBase: new URL("https://john-morales.vercel.app"),
  title: "John Fredy Morales — Senior Full-Stack Engineer",
  description,
  openGraph: {
    title: "John Fredy Morales — Senior Full-Stack Engineer",
    description,
    type: "website",
    url: "https://john-morales.vercel.app",
  },
  twitter: {
    card: "summary",
    title: "John Fredy Morales — Senior Full-Stack Engineer",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
