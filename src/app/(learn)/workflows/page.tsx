"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const workflowTopics = [
  {
    title: "Designer Workflow",
    description:
      "From Figma to production code. Learn Brian Lovin's workflow for rapid UI development with Claude.",
    href: "/workflows/designer-workflow",
    badge: "Popular",
    icon: "🎨",
  },
  {
    title: "Two-Phase Development",
    description:
      "The plan-execute pattern. Think first, code second. Maximize quality and minimize iterations.",
    href: "/workflows/two-phase-development",
    badge: null,
    icon: "📐",
  },
  {
    title: "Verification Loops",
    description:
      "Give Claude testing, linting, and type-checking. Let the AI verify its own work.",
    href: "/workflows/verification-loops",
    badge: null,
    icon: "✓",
  },
];

export default function WorkflowsPage() {
  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Badge variant="success" className="mb-4">
          Workflows
        </Badge>
        <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] text-text-primary mb-4">
          Real-World Workflows
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mb-12">
          Proven patterns from developers and designers who use Claude Code daily.
          Learn how the experts work.
        </p>
      </motion.div>

      <div className="grid gap-6">
        {workflowTopics.map((topic, index) => (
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
                        <Badge variant="success">{topic.badge}</Badge>
                      )}
                    </div>
                    <CardDescription>{topic.description}</CardDescription>
                  </div>
                  <svg
                    className="w-5 h-5 text-text-muted group-hover:text-success group-hover:translate-x-1 transition-all"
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
