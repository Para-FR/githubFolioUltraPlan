"use client";

import { motion } from "framer-motion";
import type { GitHubEvent } from "@/lib/github";

interface ContributionTimelineProps {
  events: GitHubEvent[];
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getEventInfo(event: GitHubEvent) {
  const repoName = event.repo.name.split("/")[1] ?? event.repo.name;

  if (event.type === "PushEvent") {
    const commitMsg =
      event.payload.commits?.[0]?.message?.split("\n")[0] ?? "Pushed commits";
    const commitCount = event.payload.commits?.length ?? 0;
    return {
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      ),
      title: `Pushed ${commitCount} commit${commitCount > 1 ? "s" : ""} to ${repoName}`,
      detail: commitMsg,
      color: "bg-cyan-500",
    };
  }

  return {
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    ),
    title: `Created ${event.payload.ref_type ?? "repository"} in ${repoName}`,
    detail: event.payload.ref ? `ref: ${event.payload.ref}` : null,
    color: "bg-purple-500",
  };
}

export default function ContributionTimeline({ events }: ContributionTimelineProps) {
  const displayEvents = events.slice(0, 10);

  if (displayEvents.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto"
    >
      <h2 className="text-2xl font-bold mb-8 text-center">
        <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Recent Activity
        </span>
      </h2>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-gray-800 sm:-translate-x-px" />

        {displayEvents.map((event, i) => {
          const info = getEventInfo(event);
          const isLeft = i % 2 === 0;

          return (
            <motion.div
              key={`${event.created_at}-${i}`}
              initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" }}
              className={`relative flex items-start mb-6 ${
                isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
              } flex-row`}
            >
              {/* Dot */}
              <div className="absolute left-4 sm:left-1/2 w-3 h-3 rounded-full border-2 border-gray-950 sm:-translate-x-1.5 -translate-x-1.5 top-5 z-10">
                <div className={`w-full h-full rounded-full ${info.color}`} />
              </div>

              {/* Content card */}
              <div
                className={`glass rounded-xl p-4 ml-10 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                  isLeft ? "sm:mr-auto sm:pr-6" : "sm:ml-auto sm:pl-6"
                }`}
              >
                <div className="flex items-center gap-2 text-gray-400 mb-1">
                  {info.icon}
                  <span className="text-xs">{formatDate(event.created_at)}</span>
                </div>
                <p className="text-sm font-medium text-white">{info.title}</p>
                {info.detail && (
                  <p className="text-xs text-gray-500 mt-1 truncate">{info.detail}</p>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
