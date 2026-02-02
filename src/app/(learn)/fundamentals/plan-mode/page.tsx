"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { TerminalSimulator, terminalDemos } from "@/components/interactive/TerminalSimulator";

export default function PlanModePage() {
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
          Plan Mode
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          The single most impactful technique for using Claude Code effectively.
          Separate thinking from doing.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-12"
      >
        <TerminalSimulator
          lines={terminalDemos.planMode}
          mode="plan"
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
            What is Plan Mode?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Plan Mode separates the planning phase from the execution phase. When enabled,
            Claude will analyze your request, explore the codebase, and create a detailed
            plan—without making any changes. You review the plan, and only when you approve
            does Claude proceed with implementation.
          </p>
          <Card variant="highlight" padding="md" className="mb-4">
            <div className="flex items-start gap-3">
              <span className="text-accent-cyan text-lg">💡</span>
              <div>
                <strong className="text-text-primary font-[family-name:var(--font-display)]">
                  Boris Cherny&apos;s advice:
                </strong>
                <p className="text-text-secondary mt-1">
                  &quot;Always use Plan Mode. It&apos;s the most important thing you can do
                  to get better results from Claude Code.&quot;
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            How to Enable Plan Mode
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-cyan/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-accent-cyan">
                  1
                </span>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Keyboard Shortcut
                </h4>
                <p className="text-text-secondary text-sm">
                  Press <kbd className="px-2 py-1 bg-surface-2 rounded text-xs text-accent-cyan">Shift</kbd> + <kbd className="px-2 py-1 bg-surface-2 rounded text-xs text-accent-cyan">Tab</kbd> to
                  toggle Plan Mode on or off. The mode indicator will appear in your terminal.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-cyan/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-accent-cyan">
                  2
                </span>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Command Flag
                </h4>
                <p className="text-text-secondary text-sm">
                  Start Claude with <code className="px-1.5 py-0.5 bg-surface-2 rounded text-accent-cyan text-xs">claude --plan</code> to
                  launch directly into Plan Mode.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-cyan/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-accent-cyan">
                  3
                </span>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Natural Language
                </h4>
                <p className="text-text-secondary text-sm">
                  Include phrases like &quot;plan first&quot; or &quot;create a plan before implementing&quot;
                  in your prompt to trigger planning behavior.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Why Plan Mode Works
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Fewer Mistakes
              </h3>
              <p className="text-text-secondary text-sm">
                By thinking through the implementation before coding, Claude catches
                potential issues early and avoids going down wrong paths.
              </p>
            </Card>
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Better Architecture
              </h3>
              <p className="text-text-secondary text-sm">
                Planning forces consideration of the overall structure, not just
                the immediate code change. Results in more maintainable solutions.
              </p>
            </Card>
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Human Oversight
              </h3>
              <p className="text-text-secondary text-sm">
                You review the plan before execution, catching misunderstandings
                or suggesting improvements before any code is written.
              </p>
            </Card>
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Fewer Iterations
              </h3>
              <p className="text-text-secondary text-sm">
                Getting the plan right upfront means fewer back-and-forth cycles
                of &quot;no, that&apos;s not what I meant.&quot;
              </p>
            </Card>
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
                <strong className="text-text-primary">Always start with Plan Mode</strong> for
                complex tasks, refactoring, or unfamiliar codebases.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-cyan">→</span>
              <span>
                <strong className="text-text-primary">Review the plan carefully.</strong> Suggest
                changes or ask clarifying questions before approving.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-cyan">→</span>
              <span>
                <strong className="text-text-primary">Skip it for trivial tasks</strong> like
                fixing typos, adding simple console logs, or one-line changes.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-cyan">→</span>
              <span>
                <strong className="text-text-primary">Combine with CLAUDE.md</strong> to give
                Claude context about your project during the planning phase.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
