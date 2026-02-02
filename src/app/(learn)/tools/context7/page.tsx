"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function Context7Page() {
  return (
    <article className="prose-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Badge variant="warning" className="mb-4">
          Tools
        </Badge>
        <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] text-text-primary mb-4">
          Context7
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          Up-to-date documentation from Upstash. Always have current API
          references without searching or copy-pasting.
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
            What is Context7?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Context7 is an MCP server that provides Claude with up-to-date documentation
            for popular libraries and frameworks. Instead of relying on potentially
            outdated training data, Claude can fetch the latest API references directly.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Always Current
              </h4>
              <p className="text-text-secondary text-sm">
                Documentation is fetched in real-time, so you always get the latest
                API information.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                No Copy-Paste
              </h4>
              <p className="text-text-secondary text-sm">
                Claude automatically has access to docs without you needing to
                paste them into the chat.
              </p>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Supported Documentation
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <Card padding="sm">
              <p className="text-text-primary text-sm">React</p>
            </Card>
            <Card padding="sm">
              <p className="text-text-primary text-sm">Next.js</p>
            </Card>
            <Card padding="sm">
              <p className="text-text-primary text-sm">TypeScript</p>
            </Card>
            <Card padding="sm">
              <p className="text-text-primary text-sm">Tailwind CSS</p>
            </Card>
            <Card padding="sm">
              <p className="text-text-primary text-sm">Prisma</p>
            </Card>
            <Card padding="sm">
              <p className="text-text-primary text-sm">Drizzle</p>
            </Card>
            <Card padding="sm">
              <p className="text-text-primary text-sm">tRPC</p>
            </Card>
            <Card padding="sm">
              <p className="text-text-primary text-sm">Zod</p>
            </Card>
            <Card padding="sm">
              <p className="text-text-primary text-sm">And more...</p>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Installation
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-warning/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-warning">
                  1
                </span>
              </div>
              <div className="flex-1">
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Install the MCP Server
                </h4>
                <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
                  npm install -g @upstash/context7-mcp
                </pre>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-warning/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-warning">
                  2
                </span>
              </div>
              <div className="flex-1">
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Add to MCP Config
                </h4>
                <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`// ~/.claude/mcp.json
{
  "servers": {
    "context7": {
      "command": "context7-mcp"
    }
  }
}`}
                </pre>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-warning/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-warning">
                  3
                </span>
              </div>
              <div className="flex-1">
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Start Using
                </h4>
                <p className="text-text-secondary text-sm">
                  Restart Claude Code. Context7 will automatically provide documentation
                  when Claude needs it.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Usage Examples
          </h2>
          <Card padding="md" className="mb-4">
            <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
              Asking About APIs
            </h4>
            <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`"How do I use the new useOptimistic hook in React 19?"

Claude will automatically fetch the latest React 19 docs
and provide accurate, current information.`}
            </pre>
          </Card>
          <Card padding="md">
            <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
              Implementation Help
            </h4>
            <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`"Set up Drizzle ORM with PostgreSQL"

Context7 provides the latest Drizzle documentation,
ensuring the setup uses current best practices.`}
            </pre>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Best Practices
          </h2>
          <ul className="space-y-3 text-text-secondary">
            <li className="flex items-start gap-3">
              <span className="text-warning">→</span>
              <span>
                <strong className="text-text-primary">Trust the docs.</strong> Context7
                fetches official documentation, so the information is reliable.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-warning">→</span>
              <span>
                <strong className="text-text-primary">Be specific.</strong> Ask about
                specific APIs or features for the most accurate responses.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-warning">→</span>
              <span>
                <strong className="text-text-primary">Check versions.</strong> If you&apos;re
                using an older version, mention it so Claude can account for differences.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
