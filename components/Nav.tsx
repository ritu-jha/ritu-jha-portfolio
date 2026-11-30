"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { profile } from "@/lib/data";

const links = [
  { label: "About", id: "about" },
  { label: "Work", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Education & Awards", id: "education" },
  { label: "Outside Work", id: "after-work" },
  { label: "Contact", id: "contact" },
];

export default function Nav() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Scroll spy: highlight the section currently in view.
  useEffect(() => {
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div style={{ scaleX }} className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-cyan via-electric to-purple-400" />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-xl font-bold tracking-tight">
          <span className="text-gradient">RJ</span><span className="text-cyan">.</span>
        </a>

        <ul
          onMouseLeave={() => setHovered(null)}
          className={`hidden items-center gap-0.5 rounded-full border px-1.5 py-1.5 backdrop-blur-xl transition-all duration-500 lg:flex ${
            scrolled ? "border-line/80 bg-ink/70 shadow-[0_8px_30px_-12px_rgba(77,124,255,0.45)]" : "border-line/40 bg-panel/30"
          }`}
        >
          {links.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id} className="relative">
                <a
                  href={`#${l.id}`}
                  onMouseEnter={() => setHovered(l.id)}
                  className={`relative z-10 block whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive || hovered === l.id ? "text-snow" : "text-mist"
                  }`}
                >
                  {l.label}
                </a>
                {hovered === l.id && (
                  <motion.span
                    layoutId="nav-hover"
                    className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.06]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-electric/15 ring-1 ring-inset ring-electric/40"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </li>
            );
          })}
        </ul>

        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="group hidden rounded-full bg-gradient-to-r from-cyan via-electric to-purple-400 p-px transition-shadow duration-300 hover:shadow-[0_0_24px_-4px_rgba(94,231,255,0.7)] lg:block"
        >
          <span className="block rounded-full bg-ink px-5 py-2 text-sm font-medium text-snow transition-colors duration-300 group-hover:bg-ink/70">
            Resume ↗
          </span>
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="glass rounded-full px-4 py-2 text-sm text-snow lg:hidden"
          aria-expanded={open}
          aria-label="Menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            className="glass mx-4 flex flex-col gap-1 rounded-2xl p-3 lg:hidden"
          >
            {links.map((l) => (
              <li key={l.id}>
                <a onClick={() => setOpen(false)} href={`#${l.id}`}
                  className={`block rounded-xl px-4 py-3 text-snow transition hover:bg-white/5 ${active === l.id ? "bg-electric/15" : ""}`}>
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="block rounded-xl px-4 py-3 text-cyan hover:bg-white/5">Resume ↗</a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
