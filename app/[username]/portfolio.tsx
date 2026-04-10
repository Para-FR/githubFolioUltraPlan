"use client";

import { motion } from "framer-motion";
import ParticleBackground from "@/components/ParticleBackground";
import HeroSection from "@/components/HeroSection";
import StatsCards from "@/components/StatsCards";
import LanguageChart from "@/components/LanguageChart";
import RepoGrid from "@/components/RepoGrid";
import ContributionTimeline from "@/components/ContributionTimeline";
import type { GitHubData } from "@/lib/github";

interface PortfolioProps {
  data: GitHubData;
}

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

export default function Portfolio({ data }: PortfolioProps) {
  return (
    <main className="relative min-h-screen">
      <ParticleBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12 space-y-16">
        {/* Back link */}
        <motion.a
          href="/"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to search
        </motion.a>

        {/* Hero */}
        <HeroSection user={data.user} />

        {/* Stats */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <StatsCards
            repos={data.user.public_repos}
            totalStars={data.totalStars}
            followers={data.user.followers}
            following={data.user.following}
          />
        </motion.div>

        {/* Languages */}
        <LanguageChart languages={data.languages} />

        {/* Repos */}
        <RepoGrid repos={data.repos} />

        {/* Timeline */}
        <ContributionTimeline events={data.events} />

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-gray-600 text-sm pb-8"
        >
          Generated with{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent font-semibold">
            GitHub Folio Ultra
          </span>
        </motion.footer>
      </div>
    </main>
  );
}
