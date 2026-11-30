"use client";
import { motion } from "framer-motion";

// Polaroid-style photo card: rests at a slight tilt, straightens and lifts on hover.
export default function PhotoCard({ src, alt, caption, tag, tilt, delay = 0, position = "50% 50%", width, height }: { src: string; alt: string; caption: string; tag: string; tilt: number; delay?: number; position?: string; width?: number; height?: number }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40, rotate: tilt }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      whileHover={{ y: -8, scale: 1.02 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 160, damping: 18, delay }}
      className="group relative flex h-full w-full max-w-[400px] flex-col rounded-2xl border border-line/80 bg-panel/70 p-3 pb-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur"
    >
      <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:linear-gradient(135deg,rgba(94,231,255,0.5),transparent_40%,transparent_60%,rgba(77,124,255,0.5))] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude] p-px" />
      <div className="relative overflow-hidden rounded-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          style={{ objectPosition: position }}
          loading="eager" decoding="async"
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium text-snow">{tag}</span>
      </div>
      <figcaption className="mt-4 flex flex-1 items-start gap-2.5 px-1 text-[15px] font-medium leading-snug text-snow">
        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber shadow-[0_0_10px_#f6b56b]" />
        {caption}
      </figcaption>
    </motion.figure>
  );
}
