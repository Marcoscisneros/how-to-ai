"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function VerificationLoopsPage() {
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
          Verification Loops
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          Give Claude testing, linting, and type-checking. Let the AI verify
          its own work before you review.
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
            What are Verification Loops?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Verification loops are automated checks that Claude runs after making changes.
            Instead of hoping the code works, Claude verifies it—running tests, checking
            types, linting—and fixing any issues before presenting the result to you.
          </p>
          <Card variant="highlight" padding="md" className="mb-4">
            <div className="flex items-start gap-3">
              <span className="text-success text-lg">💡</span>
              <div>
                <strong className="text-text-primary font-[family-name:var(--font-display)]">
                  Boris Cherny&apos;s advice:
                </strong>
                <p className="text-text-secondary mt-1">
                  &quot;Give Claude verification loops. Tests, linting, type-checking.
                  Let Claude verify its own work.&quot;
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Types of Verification
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card padding="md">
              <div className="text-2xl mb-2">🧪</div>
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Testing
              </h4>
              <p className="text-text-secondary text-sm">
                Run unit tests, integration tests, and E2E tests after changes.
                If tests fail, Claude fixes and reruns.
              </p>
            </Card>
            <Card padding="md">
              <div className="text-2xl mb-2">🔍</div>
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Type Checking
              </h4>
              <p className="text-text-secondary text-sm">
                For TypeScript projects, run tsc to catch type errors immediately
                after editing files.
              </p>
            </Card>
            <Card padding="md">
              <div className="text-2xl mb-2">📝</div>
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Linting
              </h4>
              <p className="text-text-secondary text-sm">
                ESLint, Prettier, and other linters ensure code style consistency
                and catch common mistakes.
              </p>
            </Card>
            <Card padding="md">
              <div className="text-2xl mb-2">🏗️</div>
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Build Verification
              </h4>
              <p className="text-text-secondary text-sm">
                Run the build process to ensure the project compiles without errors.
              </p>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Setting Up Verification
          </h2>
          <div className="space-y-4">
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                In Your Prompt
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`"Add the new feature, then run tests and fix any failures.
Make sure the build passes before you're done."`}
              </pre>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                In CLAUDE.md
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`## Verification Commands
After making changes, always run:
1. npm run lint - Fix any linting issues
2. npm run typecheck - Ensure no type errors
3. npm run test - Run the test suite
4. npm run build - Verify the build succeeds`}
              </pre>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                With Hooks
              </h4>
              <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`// .claude/hooks/post-edit.sh
#!/bin/bash
npm run lint:fix "$1"
npm run typecheck`}
              </pre>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            The Verification Loop Cycle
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
                  Make Change
                </h4>
                <p className="text-text-secondary text-sm">
                  Claude implements the requested change to the codebase.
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
                  Run Verification
                </h4>
                <p className="text-text-secondary text-sm">
                  Claude runs tests, type-check, lint, and build commands.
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
                  Fix Issues
                </h4>
                <p className="text-text-secondary text-sm">
                  If any check fails, Claude analyzes the error and fixes it.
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
                  Repeat Until Green
                </h4>
                <p className="text-text-secondary text-sm">
                  The loop continues until all checks pass. Only then does
                  Claude present the result.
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
              <span className="text-success">→</span>
              <span>
                <strong className="text-text-primary">Keep tests fast.</strong> Slow test suites
                discourage verification. Aim for quick feedback loops.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-success">→</span>
              <span>
                <strong className="text-text-primary">Set iteration limits.</strong> Prevent
                infinite loops by limiting how many times Claude can retry fixes.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-success">→</span>
              <span>
                <strong className="text-text-primary">Use targeted tests.</strong> Run only
                tests related to the changed code, not the entire suite.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-success">→</span>
              <span>
                <strong className="text-text-primary">Trust but verify.</strong> Even with
                passing tests, do a quick human review before committing.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
