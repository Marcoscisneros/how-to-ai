"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface HeadingProps {
  children: ReactNode;
  id?: string;
}

function H1({ children, id }: HeadingProps) {
  return (
    <h1
      id={id}
      className="text-4xl md:text-5xl font-[family-name:var(--font-display)] font-medium text-text-primary mb-6 mt-12 first:mt-0"
    >
      {children}
    </h1>
  );
}

function H2({ children, id }: HeadingProps) {
  return (
    <h2
      id={id}
      className="text-2xl md:text-3xl font-[family-name:var(--font-display)] font-medium text-text-primary mb-4 mt-10 first:mt-0 pb-2 border-b border-surface-2"
    >
      {children}
    </h2>
  );
}

function H3({ children, id }: HeadingProps) {
  return (
    <h3
      id={id}
      className="text-xl font-[family-name:var(--font-display)] font-medium text-text-primary mb-3 mt-8"
    >
      {children}
    </h3>
  );
}

function Paragraph({ children }: { children: ReactNode }) {
  return (
    <p className="text-text-secondary leading-relaxed mb-4 font-[family-name:var(--font-body)] text-lg">
      {children}
    </p>
  );
}

function InlineCode({ children }: { children: ReactNode }) {
  return (
    <code className="px-1.5 py-0.5 bg-surface-2 rounded-[var(--radius-sm)] text-accent-cyan font-[family-name:var(--font-display)] text-sm">
      {children}
    </code>
  );
}

function Pre({ children }: { children: ReactNode }) {
  return (
    <pre className="relative bg-surface-1 border border-surface-2 rounded-[var(--radius-lg)] p-4 overflow-x-auto mb-6 scanlines">
      {children}
    </pre>
  );
}

function CodeBlock({ children }: { children: ReactNode }) {
  return (
    <code className="font-[family-name:var(--font-display)] text-sm text-text-primary block">
      {children}
    </code>
  );
}

function UnorderedList({ children }: { children: ReactNode }) {
  return (
    <ul className="list-disc list-inside mb-4 space-y-2 text-text-secondary pl-4">
      {children}
    </ul>
  );
}

function OrderedList({ children }: { children: ReactNode }) {
  return (
    <ol className="list-decimal list-inside mb-4 space-y-2 text-text-secondary pl-4">
      {children}
    </ol>
  );
}

function ListItem({ children }: { children: ReactNode }) {
  return <li className="text-text-secondary leading-relaxed">{children}</li>;
}

function Blockquote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="border-l-4 border-accent-cyan pl-4 py-2 my-6 bg-accent-cyan/5 rounded-r-[var(--radius-md)]">
      <div className="text-text-secondary italic">{children}</div>
    </blockquote>
  );
}

function Link({ href, children }: { href?: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="text-accent-cyan hover:text-text-primary underline underline-offset-4 transition-colors"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function Table({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto mb-6">
      <table className="w-full border-collapse">{children}</table>
    </div>
  );
}

function TableHead({ children }: { children: ReactNode }) {
  return <thead className="bg-surface-2">{children}</thead>;
}

function TableRow({ children }: { children: ReactNode }) {
  return <tr className="border-b border-surface-2">{children}</tr>;
}

function TableHeader({ children }: { children: ReactNode }) {
  return (
    <th className="px-4 py-3 text-left font-[family-name:var(--font-ui)] text-sm text-text-primary">
      {children}
    </th>
  );
}

function TableCell({ children }: { children: ReactNode }) {
  return <td className="px-4 py-3 text-text-secondary text-sm">{children}</td>;
}

function HorizontalRule() {
  return <hr className="my-8 border-surface-2" />;
}

// Custom components for MDX content

interface CalloutProps {
  type?: "info" | "warning" | "tip" | "important";
  title?: string;
  children: ReactNode;
}

function Callout({ type = "info", title, children }: CalloutProps) {
  const styles = {
    info: "border-accent-cyan bg-accent-cyan/5",
    warning: "border-warning bg-warning/5",
    tip: "border-success bg-success/5",
    important: "border-accent-pink bg-accent-pink/5",
  };

  const icons = {
    info: "i",
    warning: "!",
    tip: "✓",
    important: "★",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={`border-l-4 ${styles[type]} rounded-r-[var(--radius-md)] p-4 my-6`}
    >
      <div className="flex items-start gap-3">
        <span className="w-6 h-6 rounded-full bg-surface-2 flex items-center justify-center text-xs font-[family-name:var(--font-display)]">
          {icons[type]}
        </span>
        <div className="flex-1">
          {title && (
            <h4 className="font-[family-name:var(--font-display)] text-sm font-medium text-text-primary mb-1">
              {title}
            </h4>
          )}
          <div className="text-text-secondary text-sm">{children}</div>
        </div>
      </div>
    </motion.div>
  );
}

interface KeybindProps {
  keys: string[];
}

function Keybind({ keys }: KeybindProps) {
  return (
    <span className="inline-flex items-center gap-1">
      {keys.map((key, i) => (
        <span key={i}>
          <kbd className="px-2 py-1 bg-surface-2 border border-surface-3 rounded-[var(--radius-sm)] font-[family-name:var(--font-display)] text-xs text-text-primary shadow-sm">
            {key}
          </kbd>
          {i < keys.length - 1 && (
            <span className="text-text-muted mx-1">+</span>
          )}
        </span>
      ))}
    </span>
  );
}

interface StepProps {
  number: number;
  title: string;
  children: ReactNode;
}

function Step({ number, title, children }: StepProps) {
  return (
    <div className="flex gap-4 mb-6">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent-cyan/20 flex items-center justify-center">
        <span className="font-[family-name:var(--font-display)] text-sm text-accent-cyan">
          {number}
        </span>
      </div>
      <div className="flex-1">
        <h4 className="font-[family-name:var(--font-display)] text-text-primary mb-2">
          {title}
        </h4>
        <div className="text-text-secondary text-sm">{children}</div>
      </div>
    </div>
  );
}

export const mdxComponents = {
  h1: H1,
  h2: H2,
  h3: H3,
  p: Paragraph,
  code: InlineCode,
  pre: Pre,
  ul: UnorderedList,
  ol: OrderedList,
  li: ListItem,
  blockquote: Blockquote,
  a: Link,
  table: Table,
  thead: TableHead,
  tr: TableRow,
  th: TableHeader,
  td: TableCell,
  hr: HorizontalRule,
  // Custom components
  Callout,
  Keybind,
  Step,
  Card,
  Badge,
};
