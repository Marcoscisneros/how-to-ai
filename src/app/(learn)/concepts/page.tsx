"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const conceptTopics = [
  {
    title: "Skills",
    description:
      "Reusable prompts and commands that extend Claude's capabilities. Create your own or use community skills.",
    href: "/concepts/skills",
    badge: null,
    icon: "⚡",
  },
  {
    title: "Agents",
    description:
      "Autonomous Claude sessions that can spawn subagents for parallel tasks. Orchestrate complex workflows.",
    href: "/concepts/agents",
    badge: null,
    icon: "🤖",
  },
  {
    title: "MCP",
    description:
      "Model Context Protocol connects Claude to external tools like Figma, databases, and APIs.",
    href: "/concepts/mcp",
    badge: "Key Concept",
    icon: "🔌",
  },
  {
    title: "Plugins",
    description:
      "Extend Claude Code with additional functionality. From code formatters to deployment tools.",
    href: "/concepts/plugins",
    badge: null,
    icon: "🧩",
  },
  {
    title: "Hooks",
    description:
      "Automate actions before and after tool execution. Auto-format, lint, test, and more.",
    href: "/concepts/hooks",
    badge: null,
    icon: "🪝",
  },
];

export default function ConceptsPage() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Badge variant="pink" className="mb-4">
          Concepts
        </Badge>
        <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] text-text-primary mb-4">
          Core Concepts
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mb-12">
          Understand the building blocks that power advanced Claude Code workflows.
          These concepts unlock the full potential of AI-assisted development.
        </p>
      </motion.div>

      <div className="grid gap-6">
        {conceptTopics.map((topic, index) => (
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
                        <Badge variant="pink">{topic.badge}</Badge>
                      )}
                    </div>
                    <CardDescription>{topic.description}</CardDescription>
                  </div>
                  <svg
                    className="w-5 h-5 text-text-muted group-hover:text-accent-pink group-hover:translate-x-1 transition-all"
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
