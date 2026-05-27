"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const sections = [
  {
    label: "SORTING",
    items: [{ href: "/visualizers/sorting", icon: "▤", label: "Sorting Algorithms" }],
  },
  {
    label: "SEARCHING",
    items: [{ href: "/visualizers/searching", icon: "◎", label: "Searching" }],
  },
  {
    label: "DATA STRUCTURES",
    items: [
      { href: "/visualizers/stack", icon: "⬚", label: "Stack" },
      { href: "/visualizers/queue", icon: "⊟", label: "Queue" },
      { href: "/visualizers/linked-list", icon: "⊸", label: "Linked List" },
      { href: "/visualizers/tree", icon: "⌥", label: "Tree / BST" },
      { href: "/visualizers/graph", icon: "⋈", label: "Graph" },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: 220,
        background: "var(--bg2)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        overflowY: "auto",
        flexShrink: 0,
      }}
    >
      {/* Logo */}
      <div style={{ padding: "18px 16px 12px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 30, height: 30, background: "linear-gradient(135deg,var(--accent),var(--pink))", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 800, color: "#fff", flexShrink: 0 }}>⬡</div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 800, color: "var(--text)", letterSpacing: "-0.3px" }}>DSA Viz</div>
          <div style={{ fontSize: 9, color: "var(--text3)", fontWeight: 500, letterSpacing: "0.8px" }}>VISUALIZER</div>
        </div>
      </div>

      {/* Dashboard link */}
      <div style={{ padding: "12px 8px 4px" }}>
        <Link
          href="/dashboard"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 10px",
            borderRadius: 8,
            cursor: "pointer",
            textDecoration: "none",
            color: pathname === "/dashboard" ? "var(--accent3)" : "var(--text2)",
            background: pathname === "/dashboard" ? "rgba(108,99,255,0.12)" : "transparent",
            border: pathname === "/dashboard" ? "1px solid rgba(108,99,255,0.2)" : "1px solid transparent",
            fontSize: 12.5,
            fontWeight: 600,
            transition: "all 0.15s",
            marginBottom: 2,
          }}
        >
          <span style={{ fontSize: 15, width: 18, textAlign: "center" }}>⊞</span>
          Dashboard
        </Link>
      </div>

      {/* Nav sections */}
      {sections.map((section) => (
        <div key={section.label} style={{ padding: "12px 8px 4px" }}>
          <div style={{ fontSize: 9.5, color: "var(--text3)", fontWeight: 700, letterSpacing: "1.2px", padding: "0 10px 6px" }}>
            {section.label}
          </div>
          {section.items.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 10px",
                  borderRadius: 8,
                  textDecoration: "none",
                  color: active ? "var(--accent3)" : "var(--text2)",
                  background: active ? "rgba(108,99,255,0.12)" : "transparent",
                  border: active ? "1px solid rgba(108,99,255,0.2)" : "1px solid transparent",
                  fontSize: 12.5,
                  fontWeight: active ? 600 : 500,
                  marginBottom: 2,
                  transition: "all 0.15s",
                }}
              >
                <span style={{ fontSize: 14, width: 18, textAlign: "center" }}>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
