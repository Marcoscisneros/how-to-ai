"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

interface NavSection {
  title: string;
  basePath: string;
  items: {
    label: string;
    href: string;
    badge?: string;
  }[];
}

const navigation: NavSection[] = [
  {
    title: "Fundamentals",
    basePath: "/fundamentals",
    items: [
      { label: "Plan Mode", href: "/fundamentals/plan-mode" },
      { label: "CLAUDE.md", href: "/fundamentals/claude-md" },
      { label: "Parallel Sessions", href: "/fundamentals/parallel-sessions" },
      { label: "Model Selection", href: "/fundamentals/model-selection" },
    ],
  },
  {
    title: "Concepts",
    basePath: "/concepts",
    items: [
      { label: "Skills", href: "/concepts/skills" },
      { label: "Agents", href: "/concepts/agents" },
      { label: "MCP", href: "/concepts/mcp", badge: "Key" },
      { label: "Plugins", href: "/concepts/plugins" },
      { label: "Hooks", href: "/concepts/hooks" },
    ],
  },
  {
    title: "Workflows",
    basePath: "/workflows",
    items: [
      { label: "Designer Workflow", href: "/workflows/designer-workflow" },
      { label: "Two-Phase Development", href: "/workflows/two-phase-development" },
      { label: "Verification Loops", href: "/workflows/verification-loops" },
    ],
  },
  {
    title: "Tools",
    basePath: "/tools",
    items: [
      { label: "Context7", href: "/tools/context7", badge: "New" },
      { label: "Figma MCP", href: "/tools/figma-mcp" },
      { label: "Playwright MCP", href: "/tools/playwright-mcp" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-[calc(100vh-4rem)] sticky top-16 border-r border-surface-2 overflow-y-auto py-8 px-4 hidden lg:block">
      <nav className="space-y-8">
        {navigation.map((section) => (
          <div key={section.basePath}>
            <h3 className="font-[family-name:var(--font-ui)] text-xs uppercase tracking-wider text-text-muted mb-3 px-3">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`
                        relative flex items-center gap-2 px-3 py-2 rounded-[var(--radius-md)]
                        font-[family-name:var(--font-body)] text-sm
                        transition-colors
                        ${
                          isActive
                            ? "text-accent-cyan bg-accent-cyan/10"
                            : "text-text-secondary hover:text-text-primary hover:bg-surface-2"
                        }
                      `}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute left-0 w-0.5 h-4 bg-accent-cyan rounded-full"
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      )}
                      <span>{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto text-xs px-1.5 py-0.5 rounded bg-accent-pink/10 text-accent-pink">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}
