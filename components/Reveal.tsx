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

export function SectionTitle({ title, kicker }: { index?: string; title: string; kicker?: string }) {
  return (
    <Reveal className="mb-12">
      <div className="flex items-center gap-3 text-sm">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan/60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
        </span>
        {kicker && <span className="font-medium text-mist">{kicker}</span>}
        <span className="h-px w-16 bg-gradient-to-r from-cyan/70 to-transparent" />
      </div>
      <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-snow md:text-5xl">{title}</h2>
    </Reveal>
  );
}
