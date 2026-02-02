"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function FigmaMCPPage() {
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
          Figma MCP
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          Design to code integration. Paste Figma links and get component code
          in minutes with ~85% accuracy.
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
            What is Figma MCP?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Figma MCP connects Claude to your Figma designs. Paste a link to any
            frame or component, and Claude can read the design structure, extract
            styles, and generate matching code.
          </p>
          <Card variant="highlight" padding="md" className="mb-4">
            <div className="flex items-start gap-3">
              <span className="text-warning text-lg">💡</span>
              <div>
                <strong className="text-text-primary font-[family-name:var(--font-display)]">
                  Brian Lovin&apos;s experience:
                </strong>
                <p className="text-text-secondary mt-1">
                  &quot;Paste Figma links, get ~85% accurate code in about 2 minutes.
                  Use Ctrl+V (not Command) to paste images directly.&quot;
                </p>
              </div>
            </div>
          </Card>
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
                  Get a Figma API Token
                </h4>
                <p className="text-text-secondary text-sm">
                  Go to Figma Settings → Account → Personal Access Tokens →
                  Generate new token.
                </p>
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
                  Install the MCP Server
                </h4>
                <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
                  npm install -g @anthropic/mcp-server-figma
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
                  Add to MCP Config
                </h4>
                <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`// ~/.claude/mcp.json
{
  "servers": {
    "figma": {
      "command": "mcp-server-figma",
      "env": {
        "FIGMA_TOKEN": "your-token-here"
      }
    }
  }
}`}
                </pre>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Using Figma MCP
          </h2>
          <div className="space-y-4">
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Paste a Figma Link
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`"Generate a React component from this Figma frame:
https://figma.com/file/abc123/MyDesign?node-id=1-234"`}
              </pre>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Paste an Image
              </h4>
              <p className="text-text-secondary text-sm mb-2">
                Use <kbd className="px-2 py-1 bg-surface-2 rounded text-xs">Ctrl</kbd>+<kbd className="px-2 py-1 bg-surface-2 rounded text-xs">V</kbd> (not Command+V on Mac) to paste
                a screenshot directly.
              </p>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`"Generate a component matching this design:"
[pasted image]`}
              </pre>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Specify Your Stack
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`"Generate this as a React component with Tailwind CSS,
using our existing Button and Card components from @/components/ui"`}
              </pre>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Tips for Better Results
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Use Auto Layout
              </h4>
              <p className="text-text-secondary text-sm">
                Figma&apos;s Auto Layout maps directly to CSS flexbox, producing cleaner code.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Name Your Layers
              </h4>
              <p className="text-text-secondary text-sm">
                Descriptive names like &quot;header&quot; or &quot;cta-button&quot; help Claude understand
                component structure.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Use Consistent Spacing
              </h4>
              <p className="text-text-secondary text-sm">
                Regular spacing values (4px, 8px, 16px) translate better to design systems.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Define Text Styles
              </h4>
              <p className="text-text-secondary text-sm">
                Figma text styles help Claude generate consistent typography classes.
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
              <span className="text-warning">→</span>
              <span>
                <strong className="text-text-primary">Share specific frames.</strong> Link to
                individual frames or components, not entire pages.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-warning">→</span>
              <span>
                <strong className="text-text-primary">Mention existing components.</strong> Tell
                Claude about your existing UI components to reuse them.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-warning">→</span>
              <span>
                <strong className="text-text-primary">Iterate on output.</strong> The first
                generation is ~85% accurate. Ask Claude to refine details.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-warning">→</span>
              <span>
                <strong className="text-text-primary">Export assets separately.</strong> For
                images and icons, export from Figma and reference in your code.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
