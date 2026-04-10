"use client";

import { motion } from "framer-motion";
import type { GitHubRepo } from "@/lib/github";

interface RepoGridProps {
  repos: GitHubRepo[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 200, damping: 20 } },
};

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
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

export default function RepoGrid({ repos }: RepoGridProps) {
  const topRepos = repos
    .filter((r) => !r.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6);

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="max-w-5xl mx-auto"
    >
      <h2 className="text-2xl font-bold mb-6 text-center">
        <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Top Repositories
        </span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {topRepos.map((repo) => (
          <motion.a
            key={repo.name}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            variants={cardVariants}
            whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            className="glass rounded-xl p-5 block hover:border-cyan-500/50 transition-colors duration-300 group"
          >
            <h3 className="font-semibold text-white group-hover:text-cyan-400 transition-colors truncate mb-2">
              {repo.name}
            </h3>

            {repo.description && (
              <p className="text-gray-400 text-sm line-clamp-2 mb-3">
                {repo.description}
              </p>
            )}

            <div className="flex items-center gap-4 text-xs text-gray-500">
              {repo.language && (
                <span className="flex items-center gap-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: LANG_COLORS[repo.language] ?? "#6b7280" }}
                  />
                  {repo.language}
                </span>
              )}
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
                </svg>
                {repo.stargazers_count}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75v-.878a2.25 2.25 0 10-6 0zm11-2.122a.75.75 0 00-1.5 0v1a.75.75 0 001.5 0v-1zm-1 6a.75.75 0 00-1.5 0v1a.75.75 0 001.5 0v-1zM8 9.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                </svg>
                {repo.forks_count}
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </motion.section>
  );
}
