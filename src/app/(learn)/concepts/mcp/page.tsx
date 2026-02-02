"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { TerminalSimulator, terminalDemos } from "@/components/interactive/TerminalSimulator";

export default function MCPPage() {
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
          Model Context Protocol
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          MCP connects Claude to external tools, APIs, and services. It&apos;s how Claude
          integrates with Figma, databases, monitoring tools, and more.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-12"
      >
        <TerminalSimulator
          lines={terminalDemos.mcp}
          mode="auto"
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
            What is MCP?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Model Context Protocol (MCP) is an open standard for connecting AI assistants
            to external data sources and tools. Think of it as a universal adapter that
            lets Claude interact with any service that implements the protocol.
          </p>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <Card padding="md">
              <div className="text-2xl mb-2">📊</div>
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                Data Sources
              </h4>
              <p className="text-text-secondary text-sm">
                Connect to databases, APIs, file systems, and more.
              </p>
            </Card>
            <Card padding="md">
              <div className="text-2xl mb-2">🛠️</div>
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                Tools
              </h4>
              <p className="text-text-secondary text-sm">
                Execute actions in external services like Figma or Slack.
              </p>
            </Card>
            <Card padding="md">
              <div className="text-2xl mb-2">🔄</div>
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                Context
              </h4>
              <p className="text-text-secondary text-sm">
                Provide Claude with real-time information from live systems.
              </p>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Popular MCP Servers
          </h2>
          <div className="space-y-4">
            <Card padding="md">
              <div className="flex items-start gap-4">
                <div className="text-2xl">🎨</div>
                <div>
                  <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                    Figma MCP
                  </h4>
                  <p className="text-text-secondary text-sm mb-2">
                    Paste Figma links, get component code. ~85% accuracy in about 2 minutes.
                  </p>
                  <Badge variant="cyan">Design → Code</Badge>
                </div>
              </div>
            </Card>

            <Card padding="md">
              <div className="flex items-start gap-4">
                <div className="text-2xl">📚</div>
                <div>
                  <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                    Context7
                  </h4>
                  <p className="text-text-secondary text-sm mb-2">
                    Up-to-date documentation from Upstash. Always current API references.
                  </p>
                  <Badge variant="cyan">Documentation</Badge>
                </div>
              </div>
            </Card>

            <Card padding="md">
              <div className="flex items-start gap-4">
                <div className="text-2xl">🎭</div>
                <div>
                  <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                    Playwright MCP
                  </h4>
                  <p className="text-text-secondary text-sm mb-2">
                    Automated browser testing. Write and run E2E tests with natural language.
                  </p>
                  <Badge variant="cyan">Testing</Badge>
                </div>
              </div>
            </Card>

            <Card padding="md">
              <div className="flex items-start gap-4">
                <div className="text-2xl">💬</div>
                <div>
                  <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                    Slack MCP
                  </h4>
                  <p className="text-text-secondary text-sm mb-2">
                    Search messages, post updates, integrate with team communication.
                  </p>
                  <Badge variant="cyan">Communication</Badge>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Setting Up MCP
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-pink/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-accent-pink">
                  1
                </span>
              </div>
              <div className="flex-1">
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Install the MCP Server
                </h4>
                <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
                  npm install -g @anthropic/mcp-server-figma
                </pre>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-pink/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-accent-pink">
                  2
                </span>
              </div>
              <div className="flex-1">
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Configure in Claude Settings
                </h4>
                <p className="text-text-secondary text-sm mb-2">
                  Add the server to your MCP configuration file:
                </p>
                <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`// ~/.claude/mcp.json
{
  "servers": {
    "figma": {
      "command": "mcp-server-figma",
      "env": {
        "FIGMA_TOKEN": "your-token"
      }
    }
  }
}`}
                </pre>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-pink/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-accent-pink">
                  3
                </span>
              </div>
              <div className="flex-1">
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Use in Claude Code
                </h4>
                <p className="text-text-secondary text-sm">
                  Start Claude Code and the MCP server will connect automatically.
                  Use natural language to interact with the tool.
                </p>
              </div>
            </div>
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
                <strong className="text-text-primary">Start with official servers.</strong> Use
                Anthropic-maintained MCP servers before exploring third-party options.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Secure your tokens.</strong> Never commit
                API keys to Git. Use environment variables or secret managers.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Check permissions.</strong> Understand what
                access each MCP server has before enabling it.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Monitor usage.</strong> MCP calls can have
                rate limits. Check your API usage in external services.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
