"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { TerminalSimulator, terminalDemos } from "@/components/interactive/TerminalSimulator";

export default function ClaudeMdPage() {
  return (
    <article className="prose-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Badge variant="cyan" className="mb-4">
          Fundamentals
        </Badge>
        <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] text-text-primary mb-4">
          CLAUDE.md
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          Your project&apos;s context file. Tribal knowledge that gets checked into Git
          so Claude always understands your codebase.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-12"
      >
        <TerminalSimulator
          lines={terminalDemos.claudeMd}
          mode="edit"
          className="mb-8"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-8"
      >
        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            What is CLAUDE.md?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            CLAUDE.md is a markdown file in your project root that provides context to
            Claude about your project. It&apos;s like documentation specifically for your
            AI assistant—covering tech stack, conventions, patterns, and anything else
            Claude needs to know to write code that fits your project.
          </p>
          <Card variant="highlight" padding="md" className="mb-4">
            <div className="flex items-start gap-3">
              <span className="text-accent-cyan text-lg">💡</span>
              <div>
                <strong className="text-text-primary font-[family-name:var(--font-display)]">
                  Boris Cherny&apos;s advice:
                </strong>
                <p className="text-text-secondary mt-1">
                  &quot;Maintain CLAUDE.md files. Tribal knowledge gets checked into Git.
                  Claude always knows your context.&quot;
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            What to Include
          </h2>
          <div className="space-y-4">
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Project Overview
              </h3>
              <p className="text-text-secondary text-sm mb-3">
                Brief description of what the project does, its purpose, and key features.
              </p>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`# E-commerce Platform

A multi-vendor marketplace built with Next.js.
Features: product catalog, cart, checkout, vendor dashboard.`}
              </pre>
            </Card>

            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Tech Stack
              </h3>
              <p className="text-text-secondary text-sm mb-3">
                List your frameworks, libraries, and tools. Be specific about versions.
              </p>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`## Stack
- Next.js 15 (App Router)
- TypeScript 5.3
- Prisma + PostgreSQL
- Tailwind CSS 4
- Zustand for state`}
              </pre>
            </Card>

            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Conventions & Patterns
              </h3>
              <p className="text-text-secondary text-sm mb-3">
                Document your coding standards, naming conventions, and architectural patterns.
              </p>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`## Conventions
- Use server actions for mutations
- Validate all inputs with Zod schemas
- Components in PascalCase, hooks with use prefix
- Test files adjacent to source: Component.test.tsx`}
              </pre>
            </Card>

            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Important Commands
              </h3>
              <p className="text-text-secondary text-sm mb-3">
                Common commands for development, testing, and deployment.
              </p>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`## Commands
- npm run dev - Start dev server
- npm run test - Run Vitest
- npm run lint - ESLint + Prettier
- npm run db:push - Push schema changes`}
              </pre>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Directory Structure
          </h2>
          <p className="text-text-secondary mb-4">
            Claude looks for context files in multiple locations:
          </p>
          <div className="bg-surface-1 border border-surface-2 rounded-[var(--radius-lg)] p-4 font-[family-name:var(--font-display)] text-sm">
            <div className="space-y-2 text-text-secondary">
              <div><span className="text-accent-cyan">~/.claude/</span>CLAUDE.md <span className="text-text-muted">← Global (all projects)</span></div>
              <div><span className="text-accent-cyan">./</span>CLAUDE.md <span className="text-text-muted">← Project root</span></div>
              <div><span className="text-accent-cyan">./</span>CLAUDE.local.md <span className="text-text-muted">← Personal (gitignored)</span></div>
              <div><span className="text-accent-cyan">./src/</span>CLAUDE.md <span className="text-text-muted">← Subdirectory specific</span></div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Best Practices
          </h2>
          <ul className="space-y-3 text-text-secondary">
            <li className="flex items-start gap-3">
              <span className="text-accent-cyan">→</span>
              <span>
                <strong className="text-text-primary">Keep it concise.</strong> Claude reads this
                every session, so avoid verbose documentation.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-cyan">→</span>
              <span>
                <strong className="text-text-primary">Focus on what&apos;s unique.</strong> Standard
                patterns don&apos;t need documentation. Document your specific choices.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-cyan">→</span>
              <span>
                <strong className="text-text-primary">Update regularly.</strong> As your project
                evolves, keep CLAUDE.md in sync. Outdated context causes confusion.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-cyan">→</span>
              <span>
                <strong className="text-text-primary">Commit to Git.</strong> Team members benefit
                from shared context. Personal preferences go in CLAUDE.local.md.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
