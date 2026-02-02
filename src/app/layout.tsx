import type { Metadata } from "next";
import { JetBrains_Mono, Space_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "How to AI - Learn Claude Code",
  description:
    "An interactive educational website that teaches you how to use Claude Code effectively. Learn plan mode, CLAUDE.md, MCP, agents, and more.",
  keywords: [
    "Claude Code",
    "AI coding",
    "Claude",
    "Anthropic",
    "AI assistant",
    "MCP",
    "Model Context Protocol",
  ],
  authors: [{ name: "How to AI" }],
  openGraph: {
    title: "How to AI - Learn Claude Code",
    description: "Master Claude Code with interactive tutorials and real-world workflows",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${jetbrainsMono.variable} ${spaceMono.variable} antialiased min-h-screen`}
      >
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
