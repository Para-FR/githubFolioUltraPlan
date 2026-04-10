"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

interface StatsCardsProps {
  repos: number;
  totalStars: number;
  followers: number;
  following: number;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

const stats = [
  { label: "Repositories", color: "text-cyan-400" },
  { label: "Total Stars", color: "text-yellow-400" },
  { label: "Followers", color: "text-purple-400" },
  { label: "Following", color: "text-blue-400" },
];

export default function StatsCards({ repos, totalStars, followers, following }: StatsCardsProps) {
  const values = [repos, totalStars, followers, following];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          variants={itemVariants}
          className="glass rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300"
        >
          <AnimatedCounter
            target={values[i]!}
            className={`text-3xl sm:text-4xl font-bold ${stat.color}`}
          />
          <p className="text-gray-400 text-sm mt-2">{stat.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
