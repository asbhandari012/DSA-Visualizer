"use client";
import { useState } from "react";
import { VisualizerLayout } from "@/components/layout/VisualizerLayout";
import { Button, ComplexityRow, EmptyState, InfoSection, MessageBanner, StatCard, TextInput } from "@/components/ui";
import { generateId } from "@/lib/utils";
import type { QueueItem } from "@/lib/types";

const MAX_SIZE = 10;

export default function QueuePage() {
  const [queue, setQueue] = useState<QueueItem[]>([]);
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

  const enqueue = () => {
    const val = input.trim();
    if (!val) { flash("Please enter a value.", "error"); return; }
    if (queue.length >= MAX_SIZE) { flash(`Queue full! Max size is ${MAX_SIZE}.`, "error"); return; }
    const item: QueueItem = { value: val, id: generateId() };
    setQueue((q) => [...q, item]);
    flash(`Enqueued "${val}" to rear.`, "success", item.id);
    setInput("");
  };

  const dequeue = () => {
    if (!queue.length) { flash("Queue is empty! Nothing to dequeue.", "error"); return; }
    const front = queue[0];
    flash(`Dequeued "${front.value}" from front.`, "info");
    setQueue((q) => q.slice(1));
  };

  const peekFront = () => {
    if (!queue.length) { flash("Queue is empty!", "error"); return; }
    flash(`Front element: "${queue[0].value}"`, "info", queue[0].id);
  };

  const peekRear = () => {
    if (!queue.length) { flash("Queue is empty!", "error"); return; }
    flash(`Rear element: "${queue[queue.length - 1].value}"`, "info", queue[queue.length - 1].id);
  };

  const clear = () => { setQueue([]); flash("Queue cleared.", "default"); };

  const controls = (
    <>
      <TextInput label="VALUE" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && enqueue()} placeholder="Value..." />
      <Button variant="primary" onClick={enqueue}>→ Enqueue</Button>
      <Button onClick={dequeue}>← Dequeue</Button>
      <Button variant="success" onClick={peekFront}>Front</Button>
      <Button variant="success" onClick={peekRear}>Rear</Button>
      <Button variant="danger" onClick={clear}>✕ Clear</Button>
    </>
  );

  const statsBar = (
    <>
      <StatCard label="SIZE" value={queue.length} accent />
      <StatCard label="FRONT" value={queue.length ? queue[0].value : "—"} accent />
      <StatCard label="REAR" value={queue.length ? queue[queue.length - 1].value : "—"} accent />
      <StatCard label="IS EMPTY" value={queue.length === 0 ? "true" : "false"} />
    </>
  );

  const canvas = (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Labels */}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 32px 0", flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 10, color: "var(--green)", fontWeight: 700, background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.3)", padding: "2px 8px", borderRadius: 6 }}>FRONT</span>
            <span style={{ fontSize: 10, color: "var(--text3)" }}>← dequeue from here</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 10, color: "var(--text3)" }}>enqueue here →</span>
            <span style={{ fontSize: 10, color: "var(--yellow)", fontWeight: 700, background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.3)", padding: "2px 8px", borderRadius: 6 }}>REAR</span>
          </div>
        </div>

        {/* Queue items */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 32px", gap: 0, overflowX: "auto" }}>
          {queue.length === 0 ? (
            <EmptyState icon="⊟" message="Queue is empty — enqueue elements to visualize" />
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
              {queue.map((item, idx) => {
                const isFront = idx === 0;
                const isRear = idx === queue.length - 1;
                const isHighlighted = item.id === highlighted;
                const bgColor = isFront
                  ? "rgba(74,222,128,0.15)"
                  : isRear
                    ? "rgba(251,191,36,0.12)"
                    : "rgba(96,165,250,0.1)";
                const borderColor = isFront
                  ? "var(--green)"
                  : isRear
                    ? "var(--yellow)"
                    : "rgba(96,165,250,0.4)";
                const textColor = isFront ? "var(--green)" : isRear ? "var(--yellow)" : "var(--blue)";
                return (
                  <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 0, animation: "qIn 0.2s ease-out" }}>
                    <div style={{
                      minWidth: 68,
                      height: 68,
                      padding: "0 12px",
                      borderRadius: 10,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 15,
                      fontWeight: 700,
                      fontFamily: "var(--font-geist-mono)",
                      background: isHighlighted ? "rgba(108,99,255,0.3)" : bgColor,
                      border: `2px solid ${isHighlighted ? "var(--accent)" : borderColor}`,
                      color: isHighlighted ? "var(--accent3)" : textColor,
                      transform: isHighlighted ? "scale(1.1)" : "scale(1)",
                      boxShadow: (isFront || isRear) ? `0 0 14px ${bgColor}` : "none",
                      transition: "all 0.2s",
                      flexShrink: 0,
                    }}>
                      {item.value}
                      <span style={{ fontSize: 8.5, color: "var(--text3)", fontWeight: 400, marginTop: 2 }}>
                        {isFront ? "front" : isRear ? "rear" : `[${idx}]`}
                      </span>
                    </div>
                    {idx < queue.length - 1 && (
                      <svg width="32" height="20" style={{ flexShrink: 0 }}>
                        <defs>
                          <marker id="qa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M2 1L8 5L2 9" fill="none" stroke="var(--text3)" strokeWidth="1.5" />
                          </marker>
                        </defs>
                        <line x1="4" y1="10" x2="28" y2="10" stroke="var(--text3)" strokeWidth="1.5" markerEnd="url(#qa)" />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {message && (
          <div style={{ padding: "0 24px 12px", flexShrink: 0 }}>
            <MessageBanner message={message} type={messageType} />
          </div>
        )}
      </div>

      {/* Info panel */}
      <div style={{ width: 230, background: "var(--bg2)", borderLeft: "1px solid var(--border)", padding: 14, overflowY: "auto", flexShrink: 0 }}>
        <InfoSection title="OPERATIONS">
          <ComplexityRow label="Enqueue" value="O(1)" />
          <ComplexityRow label="Dequeue" value="O(1)" />
          <ComplexityRow label="Front/Rear" value="O(1)" />
          <ComplexityRow label="Search" value="O(n)" />
          <ComplexityRow label="Space" value="O(n)" />
        </InfoSection>
        <InfoSection title="ABOUT">
          <p style={{ fontSize: 11.5, color: "var(--text2)", lineHeight: 1.65, margin: 0 }}>
            A <strong style={{ color: "var(--yellow)" }}>Queue</strong> is a FIFO (First In, First Out) structure. Elements are added to the rear and removed from the front.
          </p>
        </InfoSection>
        <InfoSection title="REAL-WORLD USES">
          {["BFS graph traversal", "CPU task scheduling", "Print spooling", "Breadth-first search", "Request handling"].map((u) => (
            <div key={u} style={{ fontSize: 11.5, color: "var(--text2)", marginBottom: 4, display: "flex", gap: 6 }}>
              <span style={{ color: "var(--yellow)" }}>▸</span>{u}
            </div>
          ))}
        </InfoSection>
      </div>

      <style>{`@keyframes qIn{from{opacity:0;transform:scale(0.7)}to{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );

  return (
    <VisualizerLayout
      title="Queue Visualizer"
      badge="FIFO"
      controls={controls}
      stats={statsBar}
      canvas={canvas}
    />
  );
}
