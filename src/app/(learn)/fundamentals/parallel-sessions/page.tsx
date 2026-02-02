"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function ParallelSessionsPage() {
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
          Parallel Sessions
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          Run multiple Claude Code sessions simultaneously. Let Claude work on
          multiple tasks while you review outputs.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="space-y-8"
      >
        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Why Parallel Sessions?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            AI coding is inherently asynchronous. While Claude is working on one task,
            you could be reviewing another, or Claude could be tackling multiple independent
            problems simultaneously. Parallel sessions let you maximize this.
          </p>
          <Card variant="highlight" padding="md" className="mb-4">
            <div className="flex items-start gap-3">
              <span className="text-accent-cyan text-lg">💡</span>
              <div>
                <strong className="text-text-primary font-[family-name:var(--font-display)]">
                  Boris Cherny&apos;s workflow:
                </strong>
                <p className="text-text-secondary mt-1">
                  &quot;I typically run 5 terminal sessions + 5-10 web/mobile sessions in parallel.
                  Let Claude work while you review.&quot;
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Setting Up Parallel Sessions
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
                  Multiple Terminal Tabs
                </h4>
                <p className="text-text-secondary text-sm">
                  Open multiple terminal tabs or windows, each with its own Claude session.
                  Use a terminal multiplexer like tmux for better organization.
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
                  Different Git Branches
                </h4>
                <p className="text-text-secondary text-sm">
                  For conflicting changes, work on different branches. This avoids file
                  conflicts and keeps changes isolated until you&apos;re ready to merge.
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
                  Separate Workspaces
                </h4>
                <p className="text-text-secondary text-sm">
                  For completely independent tasks, use different directories or projects.
                  Claude sessions are isolated by default.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Task Allocation Strategies
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                By Feature
              </h3>
              <p className="text-text-secondary text-sm">
                Assign each session to a different feature or component. Session 1
                handles auth, Session 2 handles the API, Session 3 handles UI.
              </p>
            </Card>
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                By Layer
              </h3>
              <p className="text-text-secondary text-sm">
                Divide by architectural layer. Frontend in one session, backend in
                another, infrastructure in a third.
              </p>
            </Card>
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                By Phase
              </h3>
              <p className="text-text-secondary text-sm">
                One session plans, another implements, a third writes tests. Pipeline
                your workflow for continuous progress.
              </p>
            </Card>
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                By Priority
              </h3>
              <p className="text-text-secondary text-sm">
                Critical path in one session with your focus, background tasks in
                others running autonomously.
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
                <strong className="text-text-primary">Start small.</strong> Begin with 2-3 sessions
                until you&apos;re comfortable managing context switches.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-cyan">→</span>
              <span>
                <strong className="text-text-primary">Name your sessions.</strong> Use descriptive
                terminal tab names so you remember what each session is doing.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-cyan">→</span>
              <span>
                <strong className="text-text-primary">Avoid file conflicts.</strong> Don&apos;t have
                multiple sessions editing the same file simultaneously.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-cyan">→</span>
              <span>
                <strong className="text-text-primary">Review regularly.</strong> Check in on each
                session periodically to catch issues early.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
