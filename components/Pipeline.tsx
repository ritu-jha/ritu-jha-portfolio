"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { pipeline } from "@/lib/data";

// Animated diagram: how an LLM request travels from a customer to a GPU engine.
const X = [90, 330, 570, 830];
const Y = 140;

function Node({ i, active, onHover }: { i: number; active: boolean; onHover: (i: number) => void }) {
  const icons = ["◎", "⇄", "⚙", "▦"];
  return (
    <g onMouseEnter={() => onHover(i)} className="cursor-pointer">
      <motion.circle cx={X[i]} cy={Y} r={46} fill="#0b1230" stroke={active ? "#5ee7ff" : "#2a3a7a"} strokeWidth={active ? 2.5 : 1.5}
        animate={{ r: active ? 50 : 46 }} transition={{ type: "spring", stiffness: 200 }} />
      <circle cx={X[i]} cy={Y} r={62} fill="none" stroke="#4d7cff" strokeOpacity={0.25} strokeDasharray="4 8">
        <animateTransform attributeName="transform" type="rotate" from={`0 ${X[i]} ${Y}`} to={`${i % 2 ? -360 : 360} ${X[i]} ${Y}`} dur="18s" repeatCount="indefinite" />
      </circle>
      <text x={X[i]} y={Y + 10} textAnchor="middle" fontSize="30" fill={active ? "#5ee7ff" : "#9aa7d1"}>{icons[i]}</text>
      <text x={X[i]} y={Y + 92} textAnchor="middle" fontSize="15" fontFamily="Space Grotesk, sans-serif" fontWeight={600} fill="#eef2ff">{pipeline[i].title}</text>
    </g>
  );
}

export default function Pipeline() {
  const [active, setActive] = useState(2);
  const paths = [0, 1, 2].map((i) => `M ${X[i] + 50} ${Y} C ${X[i] + 110} ${Y - 60}, ${X[i + 1] - 110} ${Y - 60}, ${X[i + 1] - 50} ${Y}`);

  return (
    <div className="glass relative overflow-hidden rounded-3xl p-6 md:p-10">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="relative">
        <svg viewBox="0 -24 920 300" className="hidden w-full md:block" role="img" aria-label="Diagram of an LLM request flowing from a customer, through global routing and the inference control plane, to GPU engines">
          <defs>
            <linearGradient id="flow" x1="0" x2="1"><stop offset="0" stopColor="#4d7cff" /><stop offset="1" stopColor="#5ee7ff" /></linearGradient>
            <filter id="glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          {paths.map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke="#1d2a5a" strokeWidth={2} />
              <path d={d} fill="none" stroke="url(#flow)" strokeWidth={2} strokeDasharray="6 10">
                <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1s" repeatCount="indefinite" />
              </path>
              {[0, 0.6, 1.2].map((b) => (
                <circle key={b} r={4.5} fill="#5ee7ff" filter="url(#glow)">
                  <animateMotion dur="1.8s" begin={`${b + i * 0.3}s`} repeatCount="indefinite" path={d} />
                </circle>
              ))}
            </g>
          ))}
          {/* GPU grid lights */}
          {Array.from({ length: 12 }).map((_, k) => {
            const cx = X[3] - 34 + (k % 4) * 23, cy = Y - 128 + Math.floor(k / 4) * 18;
            return (
              <rect key={k} x={cx} y={cy} width={16} height={12} rx={2} fill="#4d7cff">
                <animate attributeName="opacity" values="0.15;1;0.15" dur="2.4s" begin={`${(k * 0.19) % 2.4}s`} repeatCount="indefinite" />
              </rect>
            );
          })}
          <text x={X[3]} y={Y - 140} textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#9aa7d1">GPU cluster</text>
          {pipeline.map((_, i) => <Node key={i} i={i} active={active === i} onHover={setActive} />)}
        </svg>

        <div className="mt-2 grid gap-4 md:mt-6 md:grid-cols-4">
          {pipeline.map((p, i) => (
            <motion.button
              key={p.id}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`flex flex-col items-start justify-start rounded-xl border p-4 text-left transition ${active === i ? "border-cyan/60 bg-cyan/5" : "border-line bg-panel/40"}`}
            >
              <div className="font-mono text-xs text-cyan">0{i + 1}</div>
              <div className="mt-1 font-display font-semibold text-snow">{p.title}</div>
              <p className="mt-2 text-sm leading-relaxed text-mist">{p.body}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
