"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type TerminalMode = "plan" | "edit" | "auto";

interface TerminalLine {
  type: "input" | "output" | "system" | "error" | "success";
  content: string;
  delay?: number;
}

interface TerminalSimulatorProps {
  lines: TerminalLine[];
  mode?: TerminalMode;
  showModeIndicator?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  className?: string;
}

const modeColors: Record<TerminalMode, { bg: string; text: string; label: string }> = {
  plan: { bg: "bg-accent-cyan/20", text: "text-accent-cyan", label: "Plan" },
  edit: { bg: "bg-accent-pink/20", text: "text-accent-pink", label: "Edit" },
  auto: { bg: "bg-success/20", text: "text-success", label: "Auto" },
};

export function TerminalSimulator({
  lines,
  mode = "edit",
  showModeIndicator = true,
  autoPlay = true,
  loop = false,
  className = "",
}: TerminalSimulatorProps) {
  const [visibleLines, setVisibleLines] = useState<TerminalLine[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!autoPlay) return;

    const processLine = () => {
      if (currentLineIndex >= lines.length) {
        if (loop) {
          setVisibleLines([]);
          setCurrentLineIndex(0);
          setCurrentText("");
        }
        return;
      }

      const line = lines[currentLineIndex];
      const delay = line.delay || 500;

      if (line.type === "input") {
        setIsTyping(true);
        let charIndex = 0;
        const typeInterval = setInterval(() => {
          if (charIndex <= line.content.length) {
            setCurrentText(line.content.slice(0, charIndex));
            charIndex++;
          } else {
            clearInterval(typeInterval);
            setIsTyping(false);
            setVisibleLines((prev) => [...prev, line]);
            setCurrentText("");
            setCurrentLineIndex((prev) => prev + 1);
          }
        }, 40);
        return () => clearInterval(typeInterval);
      } else {
        const timeout = setTimeout(() => {
          setVisibleLines((prev) => [...prev, line]);
          setCurrentLineIndex((prev) => prev + 1);
        }, delay);
        return () => clearTimeout(timeout);
      }
    };

    const cleanup = processLine();
    return cleanup;
  }, [currentLineIndex, lines, autoPlay, loop]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [visibleLines, currentText]);

  const getLineStyle = (type: TerminalLine["type"]) => {
    switch (type) {
      case "input":
        return "text-text-primary";
      case "output":
        return "text-text-secondary";
      case "system":
        return "text-accent-cyan";
      case "error":
        return "text-error";
      case "success":
        return "text-success";
      default:
        return "text-text-secondary";
    }
  };

  return (
    <div
      className={`bg-surface-1 border border-surface-2 rounded-[var(--radius-lg)] overflow-hidden terminal-glow ${className}`}
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-surface-2 border-b border-surface-3">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-error/60" />
            <div className="w-3 h-3 rounded-full bg-warning/60" />
            <div className="w-3 h-3 rounded-full bg-success/60" />
          </div>
          <span className="text-text-muted text-xs font-[family-name:var(--font-ui)] ml-2">
            claude-code
          </span>
        </div>
        {showModeIndicator && (
          <div
            className={`px-2 py-0.5 rounded-full text-xs font-[family-name:var(--font-ui)] ${modeColors[mode].bg} ${modeColors[mode].text}`}
          >
            {modeColors[mode].label} Mode
          </div>
        )}
      </div>

      {/* Terminal Content */}
      <div
        ref={containerRef}
        className="p-4 h-64 overflow-y-auto font-[family-name:var(--font-display)] text-sm scanlines"
      >
        <AnimatePresence mode="popLayout">
          {visibleLines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`${getLineStyle(line.type)} mb-1 flex items-start gap-2`}
            >
              {line.type === "input" && (
                <span className="text-accent-cyan select-none">❯</span>
              )}
              <span className="whitespace-pre-wrap">{line.content}</span>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Current typing line */}
        {isTyping && (
          <div className="text-text-primary flex items-start gap-2">
            <span className="text-accent-cyan select-none">❯</span>
            <span>
              {currentText}
              <span className="cursor-blink">▋</span>
            </span>
          </div>
        )}

        {/* Idle cursor */}
        {!isTyping && currentLineIndex >= lines.length && (
          <div className="text-text-primary flex items-start gap-2">
            <span className="text-accent-cyan select-none">❯</span>
            <span className="cursor-blink">▋</span>
          </div>
        )}
      </div>
    </div>
  );
}

// Pre-built demo scenarios
export const terminalDemos = {
  planMode: [
    { type: "system" as const, content: "Entering Plan Mode...", delay: 500 },
    { type: "input" as const, content: "Help me build a user authentication system" },
    { type: "output" as const, content: "I'll analyze the codebase and create a plan.", delay: 800 },
    { type: "system" as const, content: "Reading project structure...", delay: 600 },
    { type: "system" as const, content: "Analyzing existing auth patterns...", delay: 800 },
    { type: "output" as const, content: "Plan created:", delay: 400 },
    { type: "output" as const, content: "1. Create User model with email/password", delay: 200 },
    { type: "output" as const, content: "2. Add JWT token generation", delay: 200 },
    { type: "output" as const, content: "3. Implement login/register endpoints", delay: 200 },
    { type: "output" as const, content: "4. Add middleware for protected routes", delay: 200 },
    { type: "system" as const, content: "Ready to execute. Press Enter to proceed.", delay: 500 },
  ],
  claudeMd: [
    { type: "input" as const, content: "cat CLAUDE.md" },
    { type: "output" as const, content: "# Project: E-commerce Platform", delay: 300 },
    { type: "output" as const, content: "", delay: 100 },
    { type: "output" as const, content: "## Stack", delay: 100 },
    { type: "output" as const, content: "- Next.js 15 with App Router", delay: 100 },
    { type: "output" as const, content: "- Prisma + PostgreSQL", delay: 100 },
    { type: "output" as const, content: "- Tailwind CSS", delay: 100 },
    { type: "output" as const, content: "", delay: 100 },
    { type: "output" as const, content: "## Conventions", delay: 100 },
    { type: "output" as const, content: "- Use server actions for mutations", delay: 100 },
    { type: "output" as const, content: "- Validate with Zod schemas", delay: 100 },
    { type: "output" as const, content: "- Test with Vitest", delay: 100 },
  ],
  mcp: [
    { type: "system" as const, content: "Connected MCP Servers:", delay: 500 },
    { type: "output" as const, content: "  ● figma-mcp     (design sync)", delay: 200 },
    { type: "output" as const, content: "  ● context7      (documentation)", delay: 200 },
    { type: "output" as const, content: "  ● playwright    (e2e testing)", delay: 200 },
    { type: "output" as const, content: "", delay: 300 },
    { type: "input" as const, content: "Generate code from Figma link" },
    { type: "system" as const, content: "Fetching Figma design...", delay: 800 },
    { type: "system" as const, content: "Analyzing component structure...", delay: 600 },
    { type: "output" as const, content: "Generated: src/components/ui/ProductCard.tsx", delay: 400 },
    { type: "success" as const, content: "✓ Code generated with ~85% accuracy", delay: 300 },
  ],
};
