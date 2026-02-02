"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function HooksPage() {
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
          Hooks
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          Automate actions before and after Claude executes tools.
          Auto-format, lint, test, and more—without manual intervention.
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
            What are Hooks?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Hooks are scripts that run automatically before or after Claude executes
            specific tools. They let you inject custom behavior into Claude&apos;s workflow
            without changing your prompts.
          </p>
          <Card variant="highlight" padding="md" className="mb-4">
            <div className="flex items-start gap-3">
              <span className="text-accent-pink text-lg">💡</span>
              <div>
                <strong className="text-text-primary font-[family-name:var(--font-display)]">
                  Boris Cherny&apos;s advice:
                </strong>
                <p className="text-text-secondary mt-1">
                  &quot;Use PostToolUse hooks for auto-formatting. Prevents CI failures
                  by ensuring code is always formatted correctly.&quot;
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Hook Types
          </h2>
          <div className="space-y-4">
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                PreToolUse
              </h3>
              <p className="text-text-secondary text-sm">
                Runs before a tool is executed. Can validate, transform, or block
                the tool call.
              </p>
            </Card>
            <Card padding="md">
              <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                PostToolUse
              </h3>
              <p className="text-text-secondary text-sm">
                Runs after a tool completes. Perfect for formatting, linting, or
                triggering follow-up actions.
              </p>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Common Hook Examples
          </h2>
          <div className="space-y-4">
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Auto-Format on Write
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto mb-2">
{`// .claude/hooks/post-write.sh
#!/bin/bash
npx prettier --write "$1"`}
              </pre>
              <p className="text-text-secondary text-sm">
                Formats every file Claude writes with Prettier.
              </p>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Lint Check After Edit
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto mb-2">
{`// .claude/hooks/post-edit.sh
#!/bin/bash
npx eslint "$1" --fix`}
              </pre>
              <p className="text-text-secondary text-sm">
                Runs ESLint with auto-fix after any file edit.
              </p>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Type Check on TypeScript Files
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto mb-2">
{`// .claude/hooks/post-write-ts.sh
#!/bin/bash
if [[ "$1" == *.ts || "$1" == *.tsx ]]; then
  npx tsc --noEmit
fi`}
              </pre>
              <p className="text-text-secondary text-sm">
                Runs TypeScript type checking after writing .ts files.
              </p>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Configuration
          </h2>
          <p className="text-text-secondary mb-4">
            Configure hooks in your .claude/settings.json:
          </p>
          <Card padding="md">
            <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`{
  "hooks": {
    "postToolUse": {
      "write": ".claude/hooks/post-write.sh",
      "edit": ".claude/hooks/post-edit.sh"
    },
    "preToolUse": {
      "bash": ".claude/hooks/pre-bash.sh"
    }
  }
}`}
            </pre>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Best Practices
          </h2>
          <ul className="space-y-3 text-text-secondary">
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Keep hooks fast.</strong> Slow hooks
                delay every operation. Use async where possible.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Handle errors gracefully.</strong> Hooks
                that fail can block Claude&apos;s workflow. Log errors, don&apos;t crash.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Test hooks independently.</strong> Make
                sure your hook scripts work before connecting them to Claude.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Version control hooks.</strong> Commit
                .claude/hooks/ so your team shares the same automation.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
