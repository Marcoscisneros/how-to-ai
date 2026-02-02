"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function TwoPhaseDevelopmentPage() {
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
          Two-Phase Development
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          The plan-execute pattern. Separate thinking from doing to maximize
          quality and minimize wasted iterations.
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
            The Two Phases
          </h2>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <Card variant="highlight" padding="md">
              <div className="text-3xl mb-3">📋</div>
              <h3 className="font-[family-name:var(--font-display)] text-text-primary text-xl mb-2">
                Phase 1: Planning
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Claude analyzes the problem, explores the codebase, considers approaches,
                and creates a detailed implementation plan.
              </p>
              <ul className="text-text-secondary text-sm space-y-1">
                <li>• Understand requirements</li>
                <li>• Explore existing code</li>
                <li>• Design the solution</li>
                <li>• Identify edge cases</li>
              </ul>
            </Card>

            <Card padding="md">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="font-[family-name:var(--font-display)] text-text-primary text-xl mb-2">
                Phase 2: Execution
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                With the plan approved, Claude implements changes systematically,
                following the agreed-upon approach.
              </p>
              <ul className="text-text-secondary text-sm space-y-1">
                <li>• Write the code</li>
                <li>• Run tests</li>
                <li>• Handle errors</li>
                <li>• Verify completion</li>
              </ul>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Why Two Phases?
          </h2>
          <div className="space-y-4">
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Catch Misunderstandings Early
              </h4>
              <p className="text-text-secondary text-sm">
                If Claude misunderstood your request, you&apos;ll see it in the plan—before
                any code is written. Correcting a plan is much faster than fixing
                implemented code.
              </p>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Better Architecture
              </h4>
              <p className="text-text-secondary text-sm">
                Planning forces Claude to think about the whole solution, not just
                the immediate next step. This leads to more coherent, maintainable
                implementations.
              </p>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Human Oversight
              </h4>
              <p className="text-text-secondary text-sm">
                You remain in control. Review the plan, suggest changes, or redirect
                entirely before committing to an approach.
              </p>
            </Card>

            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Reduced Iterations
              </h4>
              <p className="text-text-secondary text-sm">
                Getting alignment upfront means fewer cycles of &quot;no, that&apos;s not what
                I meant.&quot; The implementation phase proceeds smoothly.
              </p>
            </Card>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            In Practice
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Your Prompt
              </h4>
              <p className="text-accent-cyan text-sm font-[family-name:var(--font-display)]">
                &quot;Add user authentication to the app. Plan first, then implement.&quot;
              </p>
            </div>

            <div className="p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Claude&apos;s Plan
              </h4>
              <pre className="text-text-secondary text-sm overflow-x-auto">
{`1. Create User model with email/password fields
2. Add bcrypt for password hashing
3. Implement JWT token generation
4. Create /api/auth/register endpoint
5. Create /api/auth/login endpoint
6. Add middleware for protected routes
7. Update existing routes to use auth middleware
8. Add tests for auth flows`}
              </pre>
            </div>

            <div className="p-4 bg-surface-1 rounded-[var(--radius-lg)] border border-surface-2">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                Your Review
              </h4>
              <p className="text-text-secondary text-sm">
                &quot;Looks good, but use Argon2 instead of bcrypt. Also add OAuth
                support for Google login.&quot;
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            When to Skip Planning
          </h2>
          <p className="text-text-secondary mb-4">
            Not everything needs a formal planning phase:
          </p>
          <ul className="space-y-2 text-text-secondary">
            <li className="flex items-start gap-3">
              <span className="text-success">✓</span>
              <span>Simple bug fixes with obvious solutions</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-success">✓</span>
              <span>One-line changes or typo corrections</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-success">✓</span>
              <span>Adding console.log statements for debugging</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-success">✓</span>
              <span>Formatting or linting fixes</span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
