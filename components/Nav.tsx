"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { profile } from "@/lib/data";

const links = [
  ["01", "About", "#about"],
  ["02", "Work", "#work"],
  ["04", "Experience", "#experience"],
  ["05", "Projects", "#projects"],
  ["06", "Skills", "#skills"],
  ["08", "Contact", "#contact"],
];

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on(); window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-ink/70 backdrop-blur-xl border-b border-line/60" : ""}`}>
      <motion.div style={{ scaleX }} className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-cyan via-electric to-purple-400" />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-xl font-bold tracking-tight">
          <span className="text-gradient">RJ</span><span className="text-cyan">.</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(([n, l, h]) => (
            <li key={h}>
              <a href={h} className="group font-mono text-sm text-mist transition hover:text-snow">
                <span className="text-cyan/70">{n}.</span> {l}
                <span className="block h-px max-w-0 bg-cyan transition-all duration-300 group-hover:max-w-full" />
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-cyan/60 px-4 py-2 font-mono text-sm text-cyan transition hover:bg-cyan/10">
              Resume
            </a>
          </li>
        </ul>
        <button onClick={() => setOpen(!open)} className="md:hidden font-mono text-sm text-cyan" aria-label="Menu">
          {open ? "close" : "menu"}
        </button>
      </nav>
      {open && (
        <ul className="glass mx-4 mb-4 flex flex-col gap-4 rounded-xl p-6 md:hidden">
          {links.map(([, l, h]) => (
            <li key={h}><a onClick={() => setOpen(false)} href={h} className="font-mono text-mist">{l}</a></li>
          ))}
          <li><a href={profile.resume} target="_blank" rel="noopener noreferrer" className="font-mono text-cyan">Resume</a></li>
        </ul>
      )}
    </header>
  );
}
