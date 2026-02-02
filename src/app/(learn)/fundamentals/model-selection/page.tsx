"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function ModelSelectionPage() {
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
          Model Selection
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          Choose between Opus 4.5 and Sonnet based on your task. Understanding the
          tradeoffs between speed and capability.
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
            Available Models
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card variant="highlight" padding="md">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="pink">Recommended</Badge>
              </div>
              <h3 className="text-xl font-[family-name:var(--font-display)] text-text-primary mb-2">
                Opus 4.5
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                The most capable model. Best for complex reasoning, large refactors,
                and tasks requiring deep understanding.
              </p>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span> Superior reasoning
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span> Extended thinking
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span> Fewer iterations
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-warning">−</span> Slower response time
                </li>
              </ul>
            </Card>

            <Card padding="md">
              <h3 className="text-xl font-[family-name:var(--font-display)] text-text-primary mb-2">
                Sonnet
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Fast and capable. Great for straightforward tasks, quick edits,
                and high-volume operations.
              </p>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span> Fast responses
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span> Cost effective
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-success">✓</span> Good for simple tasks
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-warning">−</span> May need more iterations
                </li>
              </ul>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            When to Use Each Model
          </h2>

          <Card variant="highlight" padding="md" className="mb-6">
            <div className="flex items-start gap-3">
              <span className="text-accent-cyan text-lg">💡</span>
              <div>
                <strong className="text-text-primary font-[family-name:var(--font-display)]">
                  Boris Cherny&apos;s advice:
                </strong>
                <p className="text-text-secondary mt-1">
                  &quot;Use Opus 4.5 with thinking. Fewer iterations despite slower speed.
                  The time saved on back-and-forth outweighs the response time.&quot;
                </p>
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            <div className="p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Use Opus 4.5 for:
              </h4>
              <ul className="grid grid-cols-2 gap-2 text-sm text-text-secondary">
                <li>• Complex refactoring</li>
                <li>• Architecture decisions</li>
                <li>• Bug investigation</li>
                <li>• New feature design</li>
                <li>• Code review</li>
                <li>• Security analysis</li>
                <li>• Performance optimization</li>
                <li>• Unfamiliar codebases</li>
              </ul>
            </div>

            <div className="p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Use Sonnet for:
              </h4>
              <ul className="grid grid-cols-2 gap-2 text-sm text-text-secondary">
                <li>• Simple edits</li>
                <li>• Adding comments</li>
                <li>• Rename/refactor</li>
                <li>• Formatting code</li>
                <li>• Quick questions</li>
                <li>• Boilerplate generation</li>
                <li>• Test scaffolding</li>
                <li>• Documentation</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Extended Thinking
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Opus 4.5 supports extended thinking, where the model takes extra time to
            reason through complex problems before responding. This leads to higher
            quality outputs for difficult tasks.
          </p>
          <Card padding="md">
            <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
              How to enable extended thinking:
            </h4>
            <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`# In your prompt, ask Claude to think step by step
"Think through this carefully before implementing..."

# Or enable thinking mode
claude --thinking`}
            </pre>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Switching Models
          </h2>
          <p className="text-text-secondary mb-4">
            You can switch models at any time during a session:
          </p>
          <div className="bg-surface-1 border border-surface-2 rounded-[var(--radius-lg)] p-4 font-[family-name:var(--font-display)] text-sm space-y-2">
            <div className="text-text-secondary">
              <span className="text-accent-cyan">/model opus</span> - Switch to Opus 4.5
            </div>
            <div className="text-text-secondary">
              <span className="text-accent-cyan">/model sonnet</span> - Switch to Sonnet
            </div>
            <div className="text-text-secondary">
              <span className="text-accent-cyan">/model</span> - Show current model
            </div>
          </div>
        </section>
      </motion.div>
    </article>
  );
}
