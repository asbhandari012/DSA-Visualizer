"use client";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { VISUALIZERS } from "@/lib/constants";

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar />
      <section style={{ position: "relative", overflow: "hidden", padding: "100px 24px 80px" }}>
        <div style={{ position: "absolute", top: "30%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 500, background: "radial-gradient(ellipse, rgba(108,99,255,0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center", position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(108,99,255,0.12)", border: "1px solid rgba(108,99,255,0.25)", borderRadius: 20, padding: "5px 14px", fontSize: 12, color: "var(--accent3)", fontWeight: 600, marginBottom: 28 }}>✦ Interactive Algorithm Learning Platform</div>
          <h1 style={{ fontSize: "clamp(42px, 7vw, 76px)", fontWeight: 800, lineHeight: 1.1, margin: "0 0 24px", letterSpacing: "-2px" }}>
            Learn DSA with<br />
            <span style={{ background: "linear-gradient(135deg, var(--accent), var(--pink))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Beautiful Visuals</span>
          </h1>
          <p style={{ fontSize: 18, color: "var(--text2)", lineHeight: 1.7, maxWidth: 560, margin: "0 auto 40px" }}>Step through every algorithm frame-by-frame. Visualize sorting, searching, trees, graphs and more.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/dashboard" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--accent)", color: "#fff", textDecoration: "none", padding: "12px 28px", borderRadius: 12, fontSize: 15, fontWeight: 700, boxShadow: "0 0 32px rgba(108,99,255,0.4)" }}>Start Visualizing →</Link>
            <Link href="/visualizers/sorting" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--bg2)", color: "var(--text2)", textDecoration: "none", padding: "12px 28px", borderRadius: 12, fontSize: 15, fontWeight: 600, border: "1px solid var(--border2)" }}>Try Sorting →</Link>
          </div>
          <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 64, flexWrap: "wrap" }}>
            {[["7+","Visualizers"],["20+","Algorithms"],["3","Code Languages"],["60fps","Animations"]].map(([v,l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 800 }}>{v}</div>
                <div style={{ fontSize: 12, color: "var(--text3)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "40px 24px 80px", maxWidth: 1100, margin: "0 auto" }}>
        <h2 style={{ fontSize: 30, fontWeight: 800, textAlign: "center", margin: "0 0 36px", letterSpacing: "-0.8px" }}>Everything you need to master DSA</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 14 }}>
          {VISUALIZERS.map((v) => <HomeCard key={v.id} v={v} />)}
        </div>
      </section>

      <section style={{ padding: "40px 24px 80px", borderTop: "1px solid var(--border)", background: "var(--bg2)" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 36px" }}>Why Visualize Algorithms?</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
            {[{icon:"⚡",t:"Faster Learning",d:"Visual patterns stick faster than reading pseudocode alone."},{icon:"🎯",t:"Step-by-Step",d:"Pause at any frame. Understand every single iteration."},{icon:"💻",t:"3 Languages",d:"JavaScript, Python, and Java implementations included."},{icon:"🏆",t:"Interview Ready",d:"Covers 90% of common coding interview algorithms."}].map(({icon,t,d}) => (
              <div key={t} style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 12, padding: "18px 16px" }}>
                <div style={{ fontSize: 26, marginBottom: 8 }}>{icon}</div>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>{t}</div>
                <div style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.55 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 16px" }}>Ready to visualize?</h2>
        <Link href="/dashboard" style={{ display: "inline-flex", alignItems: "center", background: "linear-gradient(135deg, var(--accent), var(--pink))", color: "#fff", textDecoration: "none", padding: "14px 36px", borderRadius: 14, fontSize: 16, fontWeight: 700 }}>Open Dashboard →</Link>
      </section>

      <footer style={{ borderTop: "1px solid var(--border)", padding: "24px", textAlign: "center" }}>
        <p style={{ color: "var(--text3)", fontSize: 12, margin: 0 }}>DSA Visualizer — Built with Next.js, TypeScript & Zustand</p>
      </footer>
    </div>
  );
}

function HomeCard({ v }: { v: typeof VISUALIZERS[number] }) {
  return (
    <Link href={`/visualizers/${v.id}`} style={{ textDecoration: "none" }}>
      <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 16, padding: "20px 18px", cursor: "pointer", height: "100%", display: "flex", flexDirection: "column", gap: 8, transition: "all 0.2s" }}
        onMouseEnter={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = v.color; el.style.transform = "translateY(-3px)"; el.style.boxShadow = "0 12px 32px rgba(0,0,0,0.25)"; }}
        onMouseLeave={(e) => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = "var(--border)"; el.style.transform = "none"; el.style.boxShadow = "none"; }}
      >
        <div style={{ fontSize: 32, marginBottom: 2 }}>{v.icon}</div>
        <div style={{ fontSize: 15, fontWeight: 700 }}>{v.title}</div>
        <div style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.55, flex: 1 }}>{v.description}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {v.algorithms.slice(0, 3).map((a) => (
            <span key={a} style={{ fontSize: 9.5, color: "var(--text3)", background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 6, padding: "2px 6px" }}>{a}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
