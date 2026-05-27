"use client";
import { useState } from "react";
import type { AlgorithmInfo } from "@/lib/types";
import { ComplexityRow, InfoSection } from "@/components/ui";

interface AlgorithmPanelProps {
  info: AlgorithmInfo;
}

type Lang = "javascript" | "python" | "java";

const LANG_LABELS: Record<Lang, string> = { javascript: "JS", python: "PY", java: "Java" };

function highlight(code: string): string {
  return code
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/\b(function|return|if|else|while|for|let|const|var|of|in|break|true|false|null|undefined|def|class|import|from|void|int|new)\b/g, '<span style="color:#ff79c6">$1</span>')
    .replace(/\b(\d+)\b/g, '<span style="color:#bd93f9">$1</span>')
    .replace(/(\/\/[^\n]*)/g, '<span style="color:#6272a4;font-style:italic">$1</span>')
    .replace(/(#[^\n]*)/g, '<span style="color:#6272a4;font-style:italic">$1</span>');
}

export function AlgorithmPanel({ info }: AlgorithmPanelProps) {
  const [tab, setTab] = useState<"info" | "code">("info");
  const [lang, setLang] = useState<Lang>("javascript");

  return (
    <div style={{
      width: 260,
      background: "var(--bg2)",
      borderLeft: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      flexShrink: 0,
    }}>
      {/* Tabs */}
      <div style={{ display: "flex", borderBottom: "1px solid var(--border)", flexShrink: 0 }}>
        {(["info", "code"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              flex: 1,
              padding: "10px 0",
              fontSize: 11,
              fontWeight: 600,
              fontFamily: "inherit",
              cursor: "pointer",
              border: "none",
              borderBottom: `2px solid ${tab === t ? "var(--accent)" : "transparent"}`,
              background: "transparent",
              color: tab === t ? "var(--accent3)" : "var(--text3)",
              transition: "all 0.15s",
              textTransform: "uppercase",
              letterSpacing: "0.6px",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
        {tab === "info" ? (
          <>
            <InfoSection title="ALGORITHM">
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--text)", marginBottom: 6 }}>{info.name}</div>
              <div style={{ fontSize: 11.5, color: "var(--text2)", lineHeight: 1.6 }}>{info.description}</div>
            </InfoSection>

            <InfoSection title="TIME COMPLEXITY">
              <ComplexityRow label="Best" value={info.timeComplexity.best} />
              <ComplexityRow label="Average" value={info.timeComplexity.average} />
              <ComplexityRow label="Worst" value={info.timeComplexity.worst} />
            </InfoSection>

            <InfoSection title="SPACE COMPLEXITY">
              <ComplexityRow label="Space" value={info.spaceComplexity} />
              <ComplexityRow label="Stable" value={info.stable ? "Yes ✓" : "No ✗"} />
            </InfoSection>

            <InfoSection title="USE CASES">
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {info.useCases.map((uc, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 6, fontSize: 11.5, color: "var(--text2)" }}>
                    <span style={{ color: "var(--accent3)", marginTop: 1 }}>▸</span>
                    {uc}
                  </div>
                ))}
              </div>
            </InfoSection>
          </>
        ) : (
          <>
            {/* Language tabs */}
            <div style={{ display: "flex", gap: 4, marginBottom: 10 }}>
              {(Object.keys(LANG_LABELS) as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  style={{
                    padding: "3px 10px",
                    borderRadius: 6,
                    fontSize: 10.5,
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    border: `1px solid ${lang === l ? "var(--accent)" : "var(--border2)"}`,
                    background: lang === l ? "rgba(108,99,255,0.15)" : "var(--bg3)",
                    color: lang === l ? "var(--accent3)" : "var(--text3)",
                    transition: "all 0.15s",
                  }}
                >
                  {LANG_LABELS[l]}
                </button>
              ))}
            </div>
            <pre
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                borderRadius: 8,
                padding: "10px 12px",
                fontFamily: "var(--font-geist-mono)",
                fontSize: 10.5,
                lineHeight: 1.75,
                color: "var(--text2)",
                overflow: "auto",
                whiteSpace: "pre",
                margin: 0,
              }}
              dangerouslySetInnerHTML={{ __html: highlight(info.code[lang]) }}
            />
          </>
        )}
      </div>
    </div>
  );
}
