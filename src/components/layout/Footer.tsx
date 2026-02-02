"use client";

import Link from "next/link";

const footerLinks = [
  {
    title: "Learn",
    links: [
      { label: "Fundamentals", href: "/fundamentals" },
      { label: "Concepts", href: "/concepts" },
      { label: "Workflows", href: "/workflows" },
      { label: "Tools", href: "/tools" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Playground", href: "/playground" },
      { label: "Claude Code Docs", href: "https://docs.anthropic.com/claude-code", external: true },
      { label: "Anthropic", href: "https://anthropic.com", external: true },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "GitHub", href: "https://github.com", external: true },
      { label: "Discord", href: "https://discord.gg", external: true },
      { label: "Twitter", href: "https://twitter.com", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-surface-2 bg-surface-1 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-[var(--radius-sm)] bg-accent-cyan flex items-center justify-center">
                <span className="text-background font-[family-name:var(--font-display)] font-bold text-sm">
                  AI
                </span>
              </div>
              <span className="font-[family-name:var(--font-display)] text-lg text-text-primary">
                How to AI
              </span>
            </Link>
            <p className="text-text-secondary text-sm max-w-xs">
              Learn how to use Claude Code effectively with interactive tutorials
              and real-world workflows.
            </p>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-[family-name:var(--font-ui)] text-sm text-text-primary mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target={"external" in link ? "_blank" : undefined}
                      rel={"external" in link ? "noopener noreferrer" : undefined}
                      className="text-text-secondary text-sm hover:text-text-primary transition-colors inline-flex items-center gap-1"
                    >
                      {link.label}
                      {"external" in link && (
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="opacity-50"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-surface-2 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-sm">
            Built with Claude Code. Not affiliated with Anthropic.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-text-muted text-sm font-[family-name:var(--font-ui)]">
              &copy; {new Date().getFullYear()} How to AI
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
