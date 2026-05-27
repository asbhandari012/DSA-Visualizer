import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DSA Visualizer – Learn Data Structures & Algorithms",
  description: "Interactive visualizations of sorting, searching, stacks, queues, linked lists, trees, and graphs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, -apple-system, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
