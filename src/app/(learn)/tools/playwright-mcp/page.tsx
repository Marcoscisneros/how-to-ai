"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function PlaywrightMCPPage() {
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
          Playwright MCP
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          Automated browser testing. Write and run E2E tests with natural
          language commands.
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
            What is Playwright MCP?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Playwright MCP gives Claude the ability to control a browser, run automated
            tests, and verify UI behavior. Describe what you want to test in plain
            English, and Claude writes and executes the tests.
          </p>
          <Card variant="highlight" padding="md" className="mb-4">
            <div className="flex items-start gap-3">
              <span className="text-warning text-lg">💡</span>
              <div>
                <strong className="text-text-primary font-[family-name:var(--font-display)]">
                  Brian Lovin&apos;s workflow:
                </strong>
                <p className="text-text-secondary mt-1">
                  &quot;Use Playwright MCP for testing automation. Write tests in
                  natural language and let Claude verify your UI works correctly.&quot;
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
                  Install Playwright
                </h4>
                <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
                  npm install -D @playwright/test && npx playwright install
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
                  Install the MCP Server
                </h4>
                <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
                  npm install -g @anthropic/mcp-server-playwright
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
    "playwright": {
      "command": "mcp-server-playwright"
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
            Usage Examples
          </h2>
          <div className="space-y-4">
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Simple UI Test
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`"Test that clicking the login button shows the login form"`}
              </pre>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Form Validation
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`"Verify that submitting an empty email field shows
an error message 'Email is required'"`}
              </pre>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Navigation Flow
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`"Test the checkout flow: add item to cart,
go to checkout, fill in shipping, complete purchase"`}
              </pre>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Visual Regression
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`"Take a screenshot of the homepage and compare
it to the baseline in tests/screenshots"`}
              </pre>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            What Claude Can Do
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Navigate Pages
              </h4>
              <p className="text-text-secondary text-sm">
                Go to URLs, click links, handle redirects, and manage navigation.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Interact with Forms
              </h4>
              <p className="text-text-secondary text-sm">
                Fill inputs, click buttons, select dropdowns, check checkboxes.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Make Assertions
              </h4>
              <p className="text-text-secondary text-sm">
                Verify text content, element visibility, URL changes, and more.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Take Screenshots
              </h4>
              <p className="text-text-secondary text-sm">
                Capture page or element screenshots for visual testing.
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
                <strong className="text-text-primary">Use data-testid attributes.</strong>
                Add stable selectors to your components for reliable tests.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-warning">→</span>
              <span>
                <strong className="text-text-primary">Test one thing at a time.</strong>
                Keep tests focused for easier debugging when they fail.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-warning">→</span>
              <span>
                <strong className="text-text-primary">Run tests locally first.</strong>
                Verify tests pass on your machine before adding to CI.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-warning">→</span>
              <span>
                <strong className="text-text-primary">Save generated tests.</strong>
                Review and commit the Playwright test files Claude generates.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
