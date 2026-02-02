"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function DesignerWorkflowPage() {
  return (
    <article className="prose-custom">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Badge variant="success" className="mb-4">
          Workflows
        </Badge>
        <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] text-text-primary mb-4">
          Designer Workflow
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          From Figma to production code in minutes. Learn Brian Lovin&apos;s
          workflow for rapid UI development with Claude.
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
            The Figma to Code Pipeline
          </h2>
          <Card variant="highlight" padding="md" className="mb-4">
            <div className="flex items-start gap-3">
              <span className="text-success text-lg">💡</span>
              <div>
                <strong className="text-text-primary font-[family-name:var(--font-display)]">
                  Brian Lovin&apos;s insight:
                </strong>
                <p className="text-text-secondary mt-1">
                  &quot;Paste Figma links, get ~85% accurate code in about 2 minutes.
                  Use Ctrl+V (not Command) to paste images directly.&quot;
                </p>
              </div>
            </div>
          </Card>
          <p className="text-text-secondary mb-4 leading-relaxed">
            The Figma MCP integration lets you paste design links directly into Claude.
            It reads your design, understands the structure, and generates component code
            that closely matches your vision.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Step-by-Step Process
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-success">
                  1
                </span>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Set Up Figma MCP
                </h4>
                <p className="text-text-secondary text-sm">
                  Install and configure the Figma MCP server with your Figma API token.
                  This enables Claude to read your designs.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-success">
                  2
                </span>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Share the Figma Link
                </h4>
                <p className="text-text-secondary text-sm">
                  Copy the link to your Figma frame or component. Paste it directly
                  into your Claude Code session.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-success">
                  3
                </span>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Describe What You Want
                </h4>
                <p className="text-text-secondary text-sm">
                  Tell Claude to &quot;generate a React component from this design&quot; or be
                  more specific about framework, styling approach, etc.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
                <span className="font-[family-name:var(--font-display)] text-sm text-success">
                  4
                </span>
              </div>
              <div>
                <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-1">
                  Refine the Output
                </h4>
                <p className="text-text-secondary text-sm">
                  Review the generated code. Ask Claude to adjust spacing, colors,
                  or component structure as needed.
                </p>
              </div>
            </div>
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
                Figma designs with Auto Layout translate better to flexbox/grid CSS.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Name Your Layers
              </h4>
              <p className="text-text-secondary text-sm">
                Descriptive layer names help Claude understand component structure.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Use Components
              </h4>
              <p className="text-text-secondary text-sm">
                Figma components become reusable React components in the output.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Include Variants
              </h4>
              <p className="text-text-secondary text-sm">
                Component variants translate to props, giving you flexible components.
              </p>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Testing with Playwright
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Brian Lovin also recommends the Playwright MCP for testing your UI after
            generating it. Write tests in natural language and let Claude verify
            your components work correctly.
          </p>
          <Card padding="md">
            <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`"Test that the button changes color on hover"
"Verify the modal closes when clicking outside"
"Check that form validation shows error messages"`}
            </pre>
          </Card>
        </section>
      </motion.div>
    </article>
  );
}
