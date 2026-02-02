"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TerminalSimulator, terminalDemos } from "@/components/interactive/TerminalSimulator";

type DemoType = "planMode" | "claudeMd" | "mcp";

const demos: Record<DemoType, { title: string; description: string }> = {
  planMode: {
    title: "Plan Mode",
    description: "Watch Claude plan before implementing a feature.",
  },
  claudeMd: {
    title: "CLAUDE.md",
    description: "See how project context is read and used.",
  },
  mcp: {
    title: "MCP Integration",
    description: "Watch Claude connect to external tools.",
  },
};

export default function PlaygroundPage() {
  const [activeDemo, setActiveDemo] = useState<DemoType>("planMode");
  const [key, setKey] = useState(0);

  const handleDemoChange = (demo: DemoType) => {
    setActiveDemo(demo);
    setKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-24 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge variant="cyan" className="mb-4">
              Interactive
            </Badge>
            <h1 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] text-text-primary mb-4">
              Playground
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Explore Claude Code concepts through interactive terminal simulations.
              Select a demo to see it in action.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-8"
          >
            {/* Demo Selector */}
            <div className="flex flex-wrap justify-center gap-4">
              {(Object.keys(demos) as DemoType[]).map((demo) => (
                <Button
                  key={demo}
                  variant={activeDemo === demo ? "primary" : "secondary"}
                  onClick={() => handleDemoChange(demo)}
                >
                  {demos[demo].title}
                </Button>
              ))}
            </div>

            {/* Demo Description */}
            <Card padding="md" className="text-center">
              <h2 className="font-[family-name:var(--font-display)] text-xl text-text-primary mb-2">
                {demos[activeDemo].title}
              </h2>
              <p className="text-text-secondary">
                {demos[activeDemo].description}
              </p>
            </Card>

            {/* Terminal Simulator */}
            <TerminalSimulator
              key={key}
              lines={terminalDemos[activeDemo]}
              mode={activeDemo === "planMode" ? "plan" : activeDemo === "mcp" ? "auto" : "edit"}
              loop={true}
              className="max-w-3xl mx-auto"
            />

            {/* Replay Button */}
            <div className="text-center">
              <Button
                variant="ghost"
                onClick={() => setKey((prev) => prev + 1)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                  <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
                  <path d="M16 16h5v5" />
                </svg>
                Replay Demo
              </Button>
            </div>
          </motion.div>

          {/* Tips Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-16"
          >
            <h2 className="text-2xl font-[family-name:var(--font-display)] text-text-primary text-center mb-8">
              Try It Yourself
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card padding="md">
                <div className="text-2xl mb-3">1️⃣</div>
                <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                  Install Claude Code
                </h3>
                <p className="text-text-secondary text-sm">
                  Get started with <code className="text-accent-cyan">npm install -g @anthropic/claude-code</code>
                </p>
              </Card>
              <Card padding="md">
                <div className="text-2xl mb-3">2️⃣</div>
                <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                  Start a Session
                </h3>
                <p className="text-text-secondary text-sm">
                  Run <code className="text-accent-cyan">claude</code> in your project directory to begin.
                </p>
              </Card>
              <Card padding="md">
                <div className="text-2xl mb-3">3️⃣</div>
                <h3 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
                  Enable Plan Mode
                </h3>
                <p className="text-text-secondary text-sm">
                  Press <kbd className="px-1 bg-surface-2 rounded text-xs">Shift</kbd>+<kbd className="px-1 bg-surface-2 rounded text-xs">Tab</kbd> to toggle Plan Mode.
                </p>
              </Card>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
