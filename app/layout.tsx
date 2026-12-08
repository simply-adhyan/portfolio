import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE, p } from "@/lib/data";
import Nav from "@/components/Nav";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Adhyan Agrawal | Java Backend Developer (Spring Boot, Payments)", template: "%s | Adhyan Agrawal" },
  description: "Portfolio of Adhyan Agrawal, a Java backend developer in Chennai building Spring Boot REST APIs and payment workflows. Open to SDE-1 backend roles.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { type: "website", url: SITE, siteName: p.name, title: p.name, description: p.role },
};
const themeScript = `try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}`;
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body><Nav />{children}
        <footer className="border-t border-line py-8 text-center text-sm text-mute">© {new Date().getFullYear()} {p.name}. Built with Next.js.</footer>
      </body>
    </html>
  );
}
