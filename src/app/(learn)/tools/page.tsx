"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const toolTopics = [
  {
    title: "Context7",
    description:
      "Up-to-date documentation from Upstash. Always have current API references without searching.",
    href: "/tools/context7",
    badge: "New",
    icon: "📚",
  },
  {
    title: "Figma MCP",
    description:
      "Design to code integration. Paste Figma links and get component code in minutes.",
    href: "/tools/figma-mcp",
    badge: "Popular",
    icon: "🎨",
  },
  {
    title: "Playwright MCP",
    description:
      "Automated browser testing. Write and run E2E tests with natural language.",
    href: "/tools/playwright-mcp",
    badge: null,
    icon: "🎭",
  },
];

export default function ToolsPage() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Badge variant="warning" className="mb-4">
          Tools
        </Badge>
        <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] text-text-primary mb-4">
          MCP Tools
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mb-12">
          Powerful integrations that extend Claude Code&apos;s capabilities. Connect to
          design tools, documentation, testing frameworks, and more.
        </p>
      </motion.div>

      <div className="grid gap-6">
        {toolTopics.map((topic, index) => (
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
                        <Badge variant="warning">{topic.badge}</Badge>
                      )}
                    </div>
                    <CardDescription>{topic.description}</CardDescription>
                  </div>
                  <svg
                    className="w-5 h-5 text-text-muted group-hover:text-warning group-hover:translate-x-1 transition-all"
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
