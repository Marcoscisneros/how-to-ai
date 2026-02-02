"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const fundamentalTopics = [
  {
    title: "Plan Mode",
    description:
      "Separate planning from execution. The most important technique for effective Claude Code usage.",
    href: "/fundamentals/plan-mode",
    badge: "Essential",
    icon: "📋",
  },
  {
    title: "CLAUDE.md",
    description:
      "Your project's context file. Teach Claude about your codebase, conventions, and preferences.",
    href: "/fundamentals/claude-md",
    badge: "Essential",
    icon: "📄",
  },
  {
    title: "Parallel Sessions",
    description:
      "Run multiple Claude sessions simultaneously to maximize productivity and reduce waiting.",
    href: "/fundamentals/parallel-sessions",
    badge: null,
    icon: "🔀",
  },
  {
    title: "Model Selection",
    description:
      "When to use Opus 4.5 vs Sonnet. Understanding the tradeoffs between speed and capability.",
    href: "/fundamentals/model-selection",
    badge: null,
    icon: "🎯",
  },
];

export default function FundamentalsPage() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Badge variant="cyan" className="mb-4">
          Fundamentals
        </Badge>
        <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] text-text-primary mb-4">
          Master the Basics
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mb-12">
          These core techniques will dramatically improve your Claude Code
          experience. Start with Plan Mode—it&apos;s the single most impactful change
          you can make.
        </p>
      </motion.div>

      <div className="grid gap-6">
        {fundamentalTopics.map((topic, index) => (
          <motion.div
            key={topic.href}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={topic.href}>
              <Card variant="interactive" className="group">
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{topic.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle>{topic.title}</CardTitle>
                      {topic.badge && (
                        <Badge variant="cyan">{topic.badge}</Badge>
                      )}
                    </div>
                    <CardDescription>{topic.description}</CardDescription>
                  </div>
                  <svg
                    className="w-5 h-5 text-text-muted group-hover:text-accent-cyan group-hover:translate-x-1 transition-all"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
