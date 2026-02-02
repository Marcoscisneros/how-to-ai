"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { TerminalSimulator, terminalDemos } from "@/components/interactive/TerminalSimulator";

const learningPaths = [
  {
    title: "Fundamentals",
    description: "Master the core features: Plan Mode, CLAUDE.md, parallel sessions, and model selection.",
    href: "/fundamentals",
    badge: "Start Here",
    badgeVariant: "cyan" as const,
    topics: ["Plan Mode", "CLAUDE.md", "Sessions", "Models"],
  },
  {
    title: "Concepts",
    description: "Deep dive into Skills, Agents, MCP, Plugins, and Hooks that power advanced workflows.",
    href: "/concepts",
    badge: null,
    badgeVariant: "default" as const,
    topics: ["Skills", "Agents", "MCP", "Hooks"],
  },
  {
    title: "Workflows",
    description: "Real-world patterns from designers and developers using Claude Code daily.",
    href: "/workflows",
    badge: null,
    badgeVariant: "default" as const,
    topics: ["Designer Flow", "Two-Phase Dev", "Verification"],
  },
  {
    title: "Tools",
    description: "Explore powerful MCP integrations: Context7, Figma, Playwright, and more.",
    href: "/tools",
    badge: "New",
    badgeVariant: "pink" as const,
    topics: ["Context7", "Figma MCP", "Playwright"],
  },
];

const tips = [
  {
    number: "01",
    title: "Always use Plan Mode",
    description: "Shift+Tab separates planning from execution. Think first, code second.",
    source: "Boris Cherny",
  },
  {
    number: "02",
    title: "Run parallel sessions",
    description: "5 terminals + multiple web sessions. Let Claude work while you review.",
    source: "Boris Cherny",
  },
  {
    number: "03",
    title: "Maintain CLAUDE.md",
    description: "Tribal knowledge checked into Git. Your AI always knows the context.",
    source: "Boris Cherny",
  },
  {
    number: "04",
    title: "Use Figma MCP",
    description: "Paste links, get ~85% accurate code in 2 minutes. Design to code, fast.",
    source: "Brian Lovin",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge variant="cyan" className="mb-6">
                  Interactive Learning
                </Badge>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-[family-name:var(--font-display)] font-medium text-text-primary leading-tight mb-6">
                  Master{" "}
                  <span className="gradient-text">Claude Code</span>
                </h1>
                <p className="text-xl text-text-secondary font-[family-name:var(--font-body)] max-w-lg mb-8 leading-relaxed">
                  Learn how to use Claude Code effectively with interactive
                  tutorials, real-world workflows, and tips from the creators
                  and community.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/fundamentals">
                    <Button size="lg">
                      Start Learning
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </Button>
                  </Link>
                  <Link href="/playground">
                    <Button variant="outline" size="lg">
                      Try Playground
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="hidden lg:block"
              >
                <TerminalSimulator
                  lines={terminalDemos.planMode}
                  mode="plan"
                  loop={true}
                  className="shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Learning Paths Section */}
        <section className="py-20 px-6 bg-surface-1">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-display)] text-text-primary mb-4">
                Choose Your Path
              </h2>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Whether you&apos;re just getting started or looking to optimize your
                workflow, we&apos;ve got you covered.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {learningPaths.map((path, index) => (
                <motion.div
                  key={path.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link href={path.href}>
                    <Card variant="interactive" className="h-full">
                      <div className="flex items-start justify-between mb-4">
                        <CardTitle>{path.title}</CardTitle>
                        {path.badge && (
                          <Badge variant={path.badgeVariant}>{path.badge}</Badge>
                        )}
                      </div>
                      <CardDescription className="mb-4">
                        {path.description}
                      </CardDescription>
                      <div className="flex flex-wrap gap-2">
                        {path.topics.map((topic) => (
                          <span
                            key={topic}
                            className="text-xs px-2 py-1 bg-surface-2 rounded-[var(--radius-sm)] text-text-muted font-[family-name:var(--font-ui)]"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tips Section */}
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-display)] text-text-primary mb-4">
                Pro Tips
              </h2>
              <p className="text-text-secondary max-w-2xl">
                Wisdom from the Claude Code creator and power users.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {tips.map((tip, index) => (
                <motion.div
                  key={tip.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-6 p-6 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2"
                >
                  <div className="flex-shrink-0">
                    <span className="text-4xl font-[family-name:var(--font-display)] text-surface-3">
                      {tip.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-[family-name:var(--font-display)] text-text-primary mb-2">
                      {tip.title}
                    </h3>
                    <p className="text-text-secondary text-sm mb-3">
                      {tip.description}
                    </p>
                    <span className="text-xs text-accent-cyan font-[family-name:var(--font-ui)]">
                      — {tip.source}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-6 bg-surface-1">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-12 rounded-[var(--radius-xl)] border border-accent-cyan/20 bg-gradient-to-b from-accent-cyan/5 to-transparent"
            >
              <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-display)] text-text-primary mb-4">
                Ready to level up?
              </h2>
              <p className="text-text-secondary mb-8 max-w-lg mx-auto">
                Start with the fundamentals or jump straight into the
                interactive playground to experiment.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/fundamentals/plan-mode">
                  <Button size="lg">
                    Begin with Plan Mode
                  </Button>
                </Link>
                <Link href="/playground">
                  <Button variant="secondary" size="lg">
                    Open Playground
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
