"use client";
import { motion } from "framer-motion";
import NeuralField from "./NeuralField";
import Typewriter from "./Typewriter";
import Magnetic from "./Magnetic";
import CountUp from "./CountUp";
import { profile, stats } from "@/lib/data";

const chips = [
  { t: "LLM Inference", c: "left-[-12%] top-[12%]", d: 0 },
  { t: "GPU Capacity", c: "right-[-14%] top-[28%]", d: 1.2 },
  { t: "Multi-LoRA", c: "left-[-8%] bottom-[16%]", d: 0.6 },
  { t: "NVIDIA NIM", c: "right-[-6%] bottom-[6%]", d: 1.8 },
];

const word = {
  hidden: { opacity: 0, y: 40, rotateX: -60 },
  show: (i: number) => ({ opacity: 1, y: 0, rotateX: 0, transition: { delay: 0.25 + i * 0.07, duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } }),
};

export default function Hero() {
  const line1 = "I build the infrastructure".split(" ");
  const line2 = "that runs AI at scale.".split(" ");
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pb-52 pt-28 md:pb-36">
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -left-32 top-10 h-[28rem] w-[28rem] animate-drift rounded-full bg-royal/30 blur-[120px]" />
      <div className="absolute -right-20 bottom-0 h-[26rem] w-[26rem] animate-drift-slow rounded-full bg-cyan/20 blur-[120px]" />
      <div className="absolute left-1/2 top-1/3 h-72 w-72 animate-drift rounded-full bg-purple-500/10 blur-[100px]" />
      <NeuralField />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-6 md:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-4 py-1.5 font-mono text-xs text-mist backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.role} at Microsoft · Azure AI · open to senior roles
          </motion.div>

          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl" style={{ perspective: 800 }}>
            <span className="block">
              {line1.map((w, i) => (
                <motion.span key={i} custom={i} variants={word} initial="hidden" animate="show" className="mr-[0.25em] inline-block">{w}</motion.span>
              ))}
            </span>
            <span className="block">
              {line2.map((w, i) => (
                <motion.span key={i} custom={i + line1.length} variants={word} initial="hidden" animate="show"
                  className={`mr-[0.25em] inline-block ${i >= 2 ? "text-gradient" : ""}`}>{w}</motion.span>
              ))}
            </span>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.8 }} className="mt-6 max-w-xl text-lg text-mist">
            Hi, I&apos;m <span className="font-semibold text-snow">{profile.name}</span>,{" "}
            <span className="font-semibold text-snow">{profile.role} at Microsoft</span>. 7+ years at Microsoft and LinkedIn building{" "}
            <Typewriter words={profile.rotating} />
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7 }} className="mt-10 flex flex-wrap gap-4">
            <Magnetic href="#work" className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-electric to-royal px-7 py-3.5 font-semibold text-white shadow-[0_0_40px_-8px_rgba(77,124,255,0.8)]">
              <span className="relative z-10">See my work</span>
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Magnetic>
            <Magnetic href={profile.resume} newTab className="rounded-xl border border-line bg-panel/60 px-7 py-3.5 font-semibold text-snow backdrop-blur transition hover:border-cyan/60">
              Resume
            </Magnetic>
            <Magnetic href="#contact" className="rounded-xl px-5 py-3.5 font-mono text-sm text-cyan transition hover:text-snow">
              Get in touch →
            </Magnetic>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-square w-72 md:w-96">
          <div className="absolute -inset-3 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#5ee7ff,#4d7cff,#b98cff,#f6b56b,#5ee7ff)] opacity-80 blur-[2px]" />
          <div className="absolute -inset-10 rounded-full bg-electric/20 blur-3xl" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-ink">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover" />
          </div>
          {chips.map((c) => (
            <motion.span key={c.t}
              animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, delay: c.d, ease: "easeInOut" }}
              className={`glass absolute ${c.c} whitespace-nowrap rounded-full px-4 py-2 font-mono text-xs text-snow shadow-lg`}>
              <span className="mr-1.5 text-cyan">◆</span>{c.t}
            </motion.span>
          ))}
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-t-2xl border border-b-0 border-line bg-line/60 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 + i * 0.1 }}
              className="bg-ink/85 px-6 py-5 backdrop-blur">
              <div className="font-display text-3xl font-bold text-gradient"><CountUp value={s.value} /></div>
              <div className="mt-1 text-xs text-mist">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
