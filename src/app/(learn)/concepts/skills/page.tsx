"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

export default function SkillsPage() {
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
          Skills
        </h1>
        <p className="text-xl text-text-secondary mb-8">
          Reusable prompts and commands that extend Claude&apos;s capabilities.
          Create custom skills or use community-built ones.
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
            What are Skills?
          </h2>
          <p className="text-text-secondary mb-4 leading-relaxed">
            Skills are packaged prompts, instructions, and configurations that teach
            Claude how to perform specific tasks. They&apos;re like plugins, but for behavior
            rather than external integrations.
          </p>
          <Card variant="highlight" padding="md" className="mb-4">
            <div className="flex items-start gap-3">
              <span className="text-accent-pink text-lg">💡</span>
              <div>
                <strong className="text-text-primary font-[family-name:var(--font-display)]">
                  Boris Cherny&apos;s advice:
                </strong>
                <p className="text-text-secondary mt-1">
                  &quot;Use slash commands to automate your inner loop workflows. Put them
                  in .claude/commands/ and invoke with /.&quot;
                </p>
              </div>
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Installing Skills
          </h2>
          <Card padding="md" className="mb-4">
            <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
              From the Skills Registry
            </h4>
            <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
              npx skills add anthropics/skills/frontend-design
            </pre>
            <p className="text-text-secondary text-sm mt-2">
              Installs the frontend-design skill that guides Claude to create
              distinctive, non-generic UI designs.
            </p>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Creating Custom Skills
          </h2>
          <p className="text-text-secondary mb-4">
            Create a SKILL.md file in your .claude/skills/ directory:
          </p>
          <Card padding="md" className="mb-4">
            <pre className="bg-surface-2 p-3 rounded text-sm text-text-secondary overflow-x-auto">
{`# Code Simplifier Skill

## Purpose
Simplify and refine code for clarity and maintainability.

## Instructions
When simplifying code:
1. Remove unnecessary complexity
2. Use descriptive variable names
3. Extract repeated logic into functions
4. Prefer composition over inheritance
5. Keep functions small and focused

## Triggers
Invoke with: /simplify <file-or-selection>`}
            </pre>
          </Card>
        </section>

        <section>
          <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary mb-4 pb-2 border-b border-surface-2">
            Slash Commands
          </h2>
          <p className="text-text-secondary mb-4">
            Create command files in .claude/commands/ for quick access:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                /test
              </h4>
              <p className="text-text-secondary text-sm">
                Run the test suite and fix any failing tests.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                /review
              </h4>
              <p className="text-text-secondary text-sm">
                Review the current changes and suggest improvements.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                /deploy
              </h4>
              <p className="text-text-secondary text-sm">
                Prepare the codebase for deployment, run checks.
              </p>
            </Card>
            <Card padding="md">
              <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                /doc
              </h4>
              <p className="text-text-secondary text-sm">
                Generate documentation for the current file or function.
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
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Keep skills focused.</strong> Each skill
                should do one thing well. Combine skills for complex workflows.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Include examples.</strong> Show Claude what
                good output looks like for your skill.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-accent-pink">→</span>
              <span>
                <strong className="text-text-primary">Version control skills.</strong> Commit
                your .claude/commands/ directory to share with your team.
              </span>
            </li>
          </ul>
        </section>
      </motion.div>
    </article>
  );
}
