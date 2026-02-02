"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function PluginsPage() {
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
          Plugins
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          Extend Claude Code with additional functionality. From code formatters
          to deployment tools and beyond.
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
            What are Plugins?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Plugins are extensions that add new capabilities to Claude Code. Unlike
            MCP which connects to external services, plugins extend Claude&apos;s core
            functionality with new tools and behaviors.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Plugin Categories
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card padding="md">
              <div className="text-2xl mb-2">🎨</div>
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                Formatters
              </h4>
              <p className="text-text-secondary text-sm">
                Prettier, ESLint, and language-specific formatters for consistent code style.
              </p>
            </Card>
            <Card padding="md">
              <div className="text-2xl mb-2">🧪</div>
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                Testing
              </h4>
              <p className="text-text-secondary text-sm">
                Test runners, coverage tools, and testing utilities integration.
              </p>
            </Card>
            <Card padding="md">
              <div className="text-2xl mb-2">🚀</div>
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                Deployment
              </h4>
              <p className="text-text-secondary text-sm">
                Deploy to Vercel, AWS, or other platforms directly from Claude.
              </p>
            </Card>
            <Card padding="md">
              <div className="text-2xl mb-2">📦</div>
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                Package Management
              </h4>
              <p className="text-text-secondary text-sm">
                npm, yarn, pnpm integration for dependency management.
              </p>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Installing Plugins
          </h2>
          <Card padding="md" className="mb-4">
            <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`# Install a plugin from the registry
claude plugin add @anthropic/prettier-plugin

# List installed plugins
claude plugin list

# Remove a plugin
claude plugin remove @anthropic/prettier-plugin`}
            </pre>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Configuration
          </h2>
          <p className="text-text-secondary mb-4">
            Configure plugins in your settings:
          </p>
          <Card padding="md">
            <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`// .claude/settings.json
{
  "plugins": {
    "@anthropic/prettier-plugin": {
      "enabled": true,
      "autoFormat": true
    },
    "@anthropic/test-runner": {
      "enabled": true,
      "framework": "vitest"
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
                <strong className="text-text-primary">Start minimal.</strong> Only install
                plugins you actually need. More plugins mean more complexity.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Keep plugins updated.</strong> Check for
                updates regularly to get bug fixes and new features.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Review permissions.</strong> Understand
                what access each plugin requires before installing.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
