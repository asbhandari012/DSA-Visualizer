"use client";
import Link from "next/link";
import { Sidebar } from "@/components/layout/Sidebar";
import { VISUALIZERS } from "@/lib/constants";

export default function DashboardPage() {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      <Sidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ background: "var(--bg2)", borderBottom: "1px solid var(--border)", padding: "0 24px", height: 52, display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <h1 style={{ fontSize: 16, fontWeight: 700, flex: 1, margin: 0 }}>Dashboard</h1>
          <span style={{ background: "rgba(108,99,255,0.15)", color: "var(--accent3)", fontSize: 10, padding: "3px 8px", borderRadius: 20, border: "1px solid rgba(108,99,255,0.25)", fontWeight: 600, letterSpacing: "0.5px" }}>ALL VISUALIZERS</span>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>
          <p style={{ color: "var(--text2)", fontSize: 13, margin: "0 0 20px" }}>Select a visualizer to start learning. Each includes step-by-step animation, code in 3 languages, and complexity analysis.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 14 }}>
            {VISUALIZERS.map((v) => (
              <DashCard key={v.id} v={v} />
            ))}
          </div>
          <div style={{ marginTop: 32, padding: "20px", background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 16, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 16 }}>
            {[["7","Visualizers"],["6","Sort Algorithms"],["3","Graph Algorithms"],["3","Code Languages"],["5","Data Structures"],["All ✓","Step-by-Step"]].map(([value, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "var(--accent3)", fontFamily: "monospace" }}>{value}</div>
                <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 3 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DashCard({ v }: { v: typeof VISUALIZERS[number] }) {
  return (
    <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px", display: "flex", flexDirection: "column", gap: 10, transition: "all 0.2s" }}
      onMouseEnter={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = v.color; el.style.transform = "translateY(-2px)"; el.style.boxShadow = "0 8px 24px rgba(0,0,0,0.25)"; }}
      onMouseLeave={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = "var(--border)"; el.style.transform = "none"; el.style.boxShadow = "none"; }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 30 }}>{v.icon}</span>
        <span style={{ fontSize: 9.5, color: "var(--text3)", background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 6, padding: "2px 7px" }}>{v.algorithms.length} algos</span>
      </div>
      <div>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 5 }}>{v.title}</div>
        <div style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.55, flex: 1 }}>{v.description}</div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {v.algorithms.slice(0, 4).map((a) => (
          <span key={a} style={{ fontSize: 9.5, color: "var(--text3)", background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 6, padding: "2px 6px" }}>{a}</span>
        ))}
      </div>
      <Link href={`/visualizers/${v.id}`} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "8px", borderRadius: 8, background: `color-mix(in srgb, ${v.color} 12%, transparent)`, border: `1px solid color-mix(in srgb, ${v.color} 30%, transparent)`, color: v.color, textDecoration: "none", fontSize: 12, fontWeight: 600, marginTop: "auto" }}>
        Open Visualizer →
      </Link>
    </div>
  );
}
