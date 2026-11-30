"use client";
import { motion } from "framer-motion";

export function Reveal({ children, delay = 0, y = 28, className = "" }: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionTitle({ index, title, kicker }: { index: string; title: string; kicker?: string }) {
  return (
    <Reveal className="mb-12">
      <div className="flex items-center gap-3 font-mono text-sm text-cyan">
        <span>{index}</span>
        <span className="h-px w-12 bg-gradient-to-r from-cyan to-transparent" />
        {kicker && <span className="text-mist">{kicker}</span>}
      </div>
      <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-snow md:text-5xl">{title}</h2>
    </Reveal>
  );
}
