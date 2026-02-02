"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function AgentsPage() {
  return (
    <article className="prose-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Badge variant="pink" className="mb-4">
          Concepts
        </Badge>
        <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] text-text-primary mb-4">
          Agents & Subagents
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          Autonomous Claude sessions that can spawn child agents for parallel tasks.
          Orchestrate complex, multi-step workflows.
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
            What are Agents?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Agents are autonomous Claude sessions that can work independently on tasks.
            They can read files, write code, run commands, and even spawn subagents to
            handle subtasks in parallel.
          </p>
          <Card variant="highlight" padding="md" className="mb-4">
            <div className="flex items-start gap-3">
              <span className="text-accent-pink text-lg">💡</span>
              <div>
                <strong className="text-text-primary font-[family-name:var(--font-display)]">
                  Boris Cherny&apos;s advice:
                </strong>
                <p className="text-text-secondary mt-1">
                  &quot;Use subagents for parallel operations. code-simplifier and verify-app
                  are examples that run independently while you focus on other work.&quot;
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Agent Types
          </h2>
          <div className="space-y-4">
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Primary Agent
              </h3>
              <p className="text-text-secondary text-sm">
                The main Claude session you interact with directly. It orchestrates
                work and can delegate to subagents.
              </p>
            </Card>
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Subagents
              </h3>
              <p className="text-text-secondary text-sm">
                Child agents spawned by the primary agent. They work autonomously on
                specific subtasks and report back when complete.
              </p>
            </Card>
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Background Agents
              </h3>
              <p className="text-text-secondary text-sm">
                Long-running agents that continue working even when you&apos;re focused
                elsewhere. Great for tests, builds, and monitoring.
              </p>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Common Subagent Patterns
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                code-simplifier
              </h4>
              <p className="text-text-secondary text-sm">
                Reviews and simplifies code in the background while you continue development.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                verify-app
              </h4>
              <p className="text-text-secondary text-sm">
                Runs tests and validation after changes, ensuring nothing broke.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                doc-generator
              </h4>
              <p className="text-text-secondary text-sm">
                Creates documentation for new code while you move on to the next feature.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                test-writer
              </h4>
              <p className="text-text-secondary text-sm">
                Generates unit tests for functions as you write them.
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
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Keep subagents focused.</strong> Each
                subagent should have a clear, limited scope to avoid conflicts.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Avoid file conflicts.</strong> Don&apos;t have
                multiple agents editing the same file simultaneously.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Review subagent output.</strong> Check
                the work of subagents before committing, just like code review.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Use for independent tasks.</strong>
                Subagents work best for tasks that don&apos;t depend on each other.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
