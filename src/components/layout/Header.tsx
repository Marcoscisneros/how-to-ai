"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";

const navItems = [
  { label: "Fundamentals", href: "/fundamentals" },
  { label: "Concepts", href: "/concepts" },
  { label: "Workflows", href: "/workflows" },
  { label: "Tools", href: "/tools" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-surface-2 bg-background/80 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <motion.div
            className="w-8 h-8 rounded-[var(--radius-sm)] bg-accent-cyan flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-background font-[family-name:var(--font-display)] font-bold text-sm">
              AI
            </span>
          </motion.div>
          <span className="font-[family-name:var(--font-display)] text-lg text-text-primary group-hover:text-accent-cyan transition-colors">
            How to AI
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-[family-name:var(--font-ui)] text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/playground"
            className="font-[family-name:var(--font-ui)] text-sm px-4 py-2 bg-accent-cyan/10 text-accent-cyan rounded-[var(--radius-md)] hover:bg-accent-cyan/20 transition-colors"
          >
            Playground
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
          aria-label="Toggle menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {isMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <>
                <path d="M3 12h18" />
                <path d="M3 6h18" />
                <path d="M3 18h18" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden border-t border-surface-2 bg-background"
        >
          <div className="px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block font-[family-name:var(--font-ui)] text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/playground"
              onClick={() => setIsMenuOpen(false)}
              className="block font-[family-name:var(--font-ui)] text-sm text-accent-cyan"
            >
              Playground
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
}
