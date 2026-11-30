"use client";
import { motion } from "framer-motion";

export default function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <motion.div
        className="flex w-max gap-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {row.map((s, i) => (
          <span key={i} className="whitespace-nowrap rounded-full border border-line bg-panel/60 px-5 py-2 font-mono text-sm text-mist">
            {s}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
