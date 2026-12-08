"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
const links = [["Experience", "/#experience"], ["Projects", "/#projects"], ["Skills", "/#skills"], ["Playground", "/playground"], ["Contact", "/#contact"]];
export default function Nav() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  const toggle = () => {
    const t = dark ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch {}
    setDark(!dark);
  };
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/90 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="font-semibold min-h-[44px] inline-flex items-center">Adhyan Agrawal</Link>
        <ul className="flex items-center gap-1 text-sm">
          {links.map(([l, h]) => (
            <li key={h} className={l === "Skills" ? "hidden sm:block" : l === "Projects" || l === "Experience" ? "hidden md:block" : ""}>
              <Link href={h} className="inline-flex min-h-[44px] items-center px-3 text-mute hover:text-ink">{l}</Link>
            </li>))}
          <li><button onClick={toggle} aria-label="Toggle theme" className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-panel">
            {dark ? <Sun size={18} /> : <Moon size={18} />}</button></li>
        </ul>
      </nav>
    </header>
  );
}
