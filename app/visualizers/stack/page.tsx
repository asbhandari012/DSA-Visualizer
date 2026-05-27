"use client";
import { useState } from "react";
import { VisualizerLayout } from "@/components/layout/VisualizerLayout";
import { Button, ComplexityRow, EmptyState, InfoSection, MessageBanner, StatCard, TextInput } from "@/components/ui";
import { generateId } from "@/lib/utils";
import type { StackItem } from "@/lib/types";

const MAX_SIZE = 12;

export default function StackPage() {
  const [stack, setStack] = useState<StackItem[]>([]);
  const [input, setInput] = useState("42");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"default" | "success" | "error" | "info">("default");
  const [highlighted, setHighlighted] = useState<string | null>(null);

  const flash = (msg: string, type: typeof messageType, id?: string) => {
    setMessage(msg);
    setMessageType(type);
    if (id) { setHighlighted(id); setTimeout(() => setHighlighted(null), 800); }
    setTimeout(() => setMessage(""), 2500);
  };

  const push = () => {
    const val = input.trim();
    if (!val) { flash("Please enter a value to push.", "error"); return; }
    if (stack.length >= MAX_SIZE) { flash(`Stack overflow! Max size is ${MAX_SIZE}.`, "error"); return; }
    const item: StackItem = { value: val, id: generateId() };
    setStack((s) => [...s, item]);
    flash(`Pushed "${val}" onto the stack.`, "success", item.id);
    setInput("");
  };

  const pop = () => {
    if (!stack.length) { flash("Stack underflow! Stack is empty.", "error"); return; }
    const top = stack[stack.length - 1];
    flash(`Popped "${top.value}" from the stack.`, "info");
    setStack((s) => s.slice(0, -1));
  };

  const peek = () => {
    if (!stack.length) { flash("Stack is empty.", "error"); return; }
    const top = stack[stack.length - 1];
    flash(`Top element: "${top.value}"`, "info", top.id);
  };

  const clear = () => {
    setStack([]);
    flash("Stack cleared.", "default");
  };

  const controls = (
    <>
      <TextInput label="VALUE" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && push()} placeholder="Value..." />
      <Button variant="primary" onClick={push}>↑ Push</Button>
      <Button onClick={pop}>↓ Pop</Button>
      <Button variant="success" onClick={peek}>👁 Peek</Button>
      <Button variant="danger" onClick={clear}>✕ Clear</Button>
    </>
  );

  const statsBar = (
    <>
      <StatCard label="SIZE" value={stack.length} accent />
      <StatCard label="TOP" value={stack.length ? stack[stack.length - 1].value : "—"} accent />
      <StatCard label="IS EMPTY" value={stack.length === 0 ? "true" : "false"} />
      <StatCard label="MAX SIZE" value={MAX_SIZE} />
    </>
  );

  const canvas = (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      {/* Stack visual */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", padding: "20px 40px 20px", gap: 0, overflowY: "auto" }}>
        {message && (
          <div style={{ position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 10, minWidth: 240 }}>
            <MessageBanner message={message} type={messageType} />
          </div>
        )}

        {stack.length === 0 ? (
          <EmptyState icon="⬚" message="Stack is empty — push elements to visualize" />
        ) : (
          <div style={{ display: "flex", flexDirection: "column-reverse", alignItems: "center", gap: 4, width: "100%", maxWidth: 320 }}>
            {/* TOP pointer */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", justifyContent: "flex-start", paddingLeft: 8, marginBottom: 4 }}>
              <span style={{ fontSize: 11, color: "var(--accent3)", fontWeight: 700 }}>TOP →</span>
              <span style={{ fontSize: 11, color: "var(--text2)", fontFamily: "var(--font-geist-mono)" }}>
                {stack[stack.length - 1].value}
              </span>
            </div>
            {[...stack].reverse().map((item, revIdx) => {
              const isTop = revIdx === 0;
              const isHighlighted = item.id === highlighted;
              return (
                <div
                  key={item.id}
                  style={{
                    width: "100%",
                    maxWidth: 280,
                    height: 52,
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 16px",
                    fontSize: 15,
                    fontWeight: 700,
                    fontFamily: "var(--font-geist-mono)",
                    background: isHighlighted
                      ? "rgba(108,99,255,0.5)"
                      : isTop
                        ? "rgba(108,99,255,0.3)"
                        : "rgba(108,99,255,0.12)",
                    border: `1.5px solid ${isHighlighted ? "var(--accent2)" : isTop ? "var(--accent)" : "rgba(108,99,255,0.25)"}`,
                    color: isTop ? "var(--text)" : "var(--accent3)",
                    boxShadow: isTop ? "0 0 16px rgba(108,99,255,0.25)" : "none",
                    transform: isHighlighted ? "scale(1.03)" : "scale(1)",
                    transition: "all 0.25s ease",
                    animation: "slideDown 0.2s ease-out",
                  }}
                >
                  <span>{item.value}</span>
                  {isTop && <span style={{ fontSize: 9, color: "var(--accent3)", fontWeight: 600, letterSpacing: "0.6px" }}>TOP</span>}
                  <span style={{ fontSize: 10, color: "var(--text3)", minWidth: 20, textAlign: "right" }}>
                    [{stack.length - 1 - revIdx}]
                  </span>
                </div>
              );
            })}
            {/* Bottom bar */}
            <div style={{ width: "100%", maxWidth: 280, height: 6, background: "var(--border2)", borderRadius: "0 0 8px 8px" }} />
          </div>
        )}
      </div>

      {/* Info panel */}
      <div style={{ width: 230, background: "var(--bg2)", borderLeft: "1px solid var(--border)", padding: 14, overflowY: "auto", flexShrink: 0 }}>
        <InfoSection title="OPERATIONS">
          <ComplexityRow label="Push" value="O(1)" />
          <ComplexityRow label="Pop" value="O(1)" />
          <ComplexityRow label="Peek" value="O(1)" />
          <ComplexityRow label="Search" value="O(n)" />
          <ComplexityRow label="Space" value="O(n)" />
        </InfoSection>
        <InfoSection title="ABOUT">
          <p style={{ fontSize: 11.5, color: "var(--text2)", lineHeight: 1.65, margin: 0 }}>
            A <strong style={{ color: "var(--accent3)" }}>Stack</strong> is a LIFO (Last In, First Out) data structure. Elements are added and removed only from the top.
          </p>
        </InfoSection>
        <InfoSection title="REAL-WORLD USES">
          {["Function call stack", "Undo / Redo operations", "Browser back button", "Expression evaluation", "Balanced parentheses"].map((u) => (
            <div key={u} style={{ fontSize: 11.5, color: "var(--text2)", marginBottom: 4, display: "flex", gap: 6 }}>
              <span style={{ color: "var(--accent3)" }}>▸</span>{u}
            </div>
          ))}
        </InfoSection>
      </div>

      <style>{`@keyframes slideDown{from{opacity:0;transform:translateY(-16px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );

  return (
    <VisualizerLayout
      title="Stack Visualizer"
      badge="LIFO"
      controls={controls}
      stats={statsBar}
      canvas={canvas}
    />
  );
}
