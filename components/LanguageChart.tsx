"use client";

import { motion } from "framer-motion";
import type { LanguageStats } from "@/lib/github";

interface LanguageChartProps {
  languages: LanguageStats;
}

const LANG_COLORS: Record<string, string> = {
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  Ruby: "#701516",
  PHP: "#4F5D95",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Lua: "#000080",
  Zig: "#ec915c",
  Elixir: "#6e4a7e",
  Haskell: "#5e5086",
  Scala: "#c22d40",
};

function getColor(lang: string): string {
  return LANG_COLORS[lang] ?? "#6b7280";
}

export default function LanguageChart({ languages }: LanguageChartProps) {
  const total = Object.values(languages).reduce((a, b) => a + b, 0);
  if (total === 0) return null;

  const sorted = Object.entries(languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8);

  const segments: { lang: string; pct: number; color: string }[] = [];
  let cumulative = 0;
  for (const [lang, bytes] of sorted) {
    const pct = (bytes / total) * 100;
    segments.push({ lang, pct, color: getColor(lang) });
    cumulative += pct;
  }
  if (cumulative < 100) {
    segments.push({ lang: "Other", pct: 100 - cumulative, color: "#6b7280" });
  }

  // Build conic-gradient
  let gradientParts: string[] = [];
  let angle = 0;
  for (const seg of segments) {
    const end = angle + (seg.pct / 100) * 360;
    gradientParts.push(`${seg.color} ${angle}deg ${end}deg`);
    angle = end;
  }
  const gradient = `conic-gradient(${gradientParts.join(", ")})`;

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass rounded-2xl p-8 max-w-2xl mx-auto"
    >
      <h2 className="text-2xl font-bold mb-6 text-center">
        <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Languages
        </span>
      </h2>

      <div className="flex flex-col sm:flex-row items-center gap-8">
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8, type: "spring", stiffness: 100 }}
          className="w-48 h-48 rounded-full shrink-0 relative"
          style={{ background: gradient }}
        >
          <div className="absolute inset-4 rounded-full bg-gray-950 flex items-center justify-center">
            <span className="text-gray-400 text-xs text-center">
              {sorted.length} langs
            </span>
          </div>
        </motion.div>

        <div className="flex-1 grid grid-cols-2 gap-x-6 gap-y-2">
          {segments.map((seg, i) => (
            <motion.div
              key={seg.lang}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.05, duration: 0.4 }}
              className="flex items-center gap-2 text-sm"
            >
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{ background: seg.color }}
              />
              <span className="text-gray-300 truncate">{seg.lang}</span>
              <span className="text-gray-500 ml-auto">{seg.pct.toFixed(1)}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
