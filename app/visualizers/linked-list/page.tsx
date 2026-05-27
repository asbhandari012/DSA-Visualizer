"use client";
import { useState } from "react";
import { VisualizerLayout } from "@/components/layout/VisualizerLayout";
import { Button, ComplexityRow, Divider, EmptyState, InfoSection, MessageBanner, NumberInput, StatCard, TextInput } from "@/components/ui";
import { generateId } from "@/lib/utils";
import type { LinkedListNode } from "@/lib/types";

export default function LinkedListPage() {
  const [list, setList] = useState<LinkedListNode[]>([]);
  const [input, setInput] = useState("42");
  const [indexInput, setIndexInput] = useState(0);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"default" | "success" | "error" | "info">("default");
  const [activeId, setActiveId] = useState<string | null>(null);

  const flash = (msg: string, type: typeof messageType, id?: string) => {
    setMessage(msg);
    setMessageType(type);
    if (id) { setActiveId(id); setTimeout(() => setActiveId(null), 900); }
    else setTimeout(() => setMessage(""), 2500);
  };

  const insertHead = () => {
    const val = input.trim(); if (!val) return;
    const node: LinkedListNode = { value: val, id: generateId(), state: "default" };
    setList((l) => [node, ...l]);
    flash(`Inserted "${val}" at head.`, "success", node.id);
    setInput("");
  };

  const insertTail = () => {
    const val = input.trim(); if (!val) return;
    const node: LinkedListNode = { value: val, id: generateId(), state: "default" };
    setList((l) => [...l, node]);
    flash(`Inserted "${val}" at tail.`, "success", node.id);
    setInput("");
  };

  const insertAt = () => {
    const val = input.trim(); if (!val) return;
    const idx = Math.max(0, Math.min(indexInput, list.length));
    const node: LinkedListNode = { value: val, id: generateId(), state: "default" };
    setList((l) => { const copy = [...l]; copy.splice(idx, 0, node); return copy; });
    flash(`Inserted "${val}" at index ${idx}.`, "success", node.id);
    setInput("");
  };

  const deleteAt = () => {
    if (!list.length) { flash("List is empty!", "error"); return; }
    const idx = Math.max(0, Math.min(indexInput, list.length - 1));
    const removed = list[idx];
    flash(`Deleted "${removed.value}" from index ${idx}.`, "info");
    setList((l) => l.filter((_, i) => i !== idx));
  };

  const deleteHead = () => {
    if (!list.length) { flash("List is empty!", "error"); return; }
    flash(`Deleted head "${list[0].value}".`, "info");
    setList((l) => l.slice(1));
  };

  const search = () => {
    const val = input.trim(); if (!val) return;
    const idx = list.findIndex((n) => n.value === val);
    if (idx >= 0) {
      flash(`Found "${val}" at index ${idx}.`, "success", list[idx].id);
    } else {
      flash(`"${val}" not found in list.`, "error");
    }
  };

  const clear = () => { setList([]); setMessage(""); flash("List cleared.", "default"); };

  const controls = (
    <>
      <TextInput label="VALUE" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && insertTail()} placeholder="Value..." />
      <NumberInput label="INDEX" value={indexInput} min={0} onChange={(e) => setIndexInput(Number(e.target.value))} style={{ width: 58 }} />
      <Divider />
      <Button variant="primary" onClick={insertHead}>+ Head</Button>
      <Button variant="primary" onClick={insertTail}>+ Tail</Button>
      <Button onClick={insertAt}>Insert[i]</Button>
      <Button variant="danger" onClick={deleteHead}>- Head</Button>
      <Button variant="danger" onClick={deleteAt}>Delete[i]</Button>
      <Button variant="success" onClick={search}>Search</Button>
      <Button variant="danger" onClick={clear}>✕ Clear</Button>
    </>
  );

  const statsBar = (
    <>
      <StatCard label="LENGTH" value={list.length} accent />
      <StatCard label="HEAD" value={list.length ? list[0].value : "—"} accent />
      <StatCard label="TAIL" value={list.length ? list[list.length - 1].value : "—"} accent />
    </>
  );

  const canvas = (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ flex: 1, display: "flex", alignItems: "center", padding: "0 24px", overflowX: "auto" }}>
          {list.length === 0 ? (
            <EmptyState icon="⊸" message="Linked list is empty — insert nodes to visualize" />
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
              {list.map((node, idx) => {
                const isHead = idx === 0;
                const isTail = idx === list.length - 1;
                const isActive = node.id === activeId;
                return (
                  <div key={node.id} style={{ display: "flex", alignItems: "center", animation: "llIn 0.22s ease-out" }}>
                    <div style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 4,
                    }}>
                      {/* Index label */}
                      <span style={{ fontSize: 9, color: "var(--text3)", fontFamily: "var(--font-geist-mono)" }}>[{idx}]</span>
                      {/* Node box */}
                      <div style={{
                        width: 72,
                        height: 60,
                        borderRadius: 10,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        background: isActive
                          ? "rgba(108,99,255,0.3)"
                          : isHead
                            ? "rgba(74,222,128,0.12)"
                            : isTail
                              ? "rgba(251,191,36,0.1)"
                              : "var(--bg3)",
                        border: `2px solid ${isActive ? "var(--accent)" : isHead ? "var(--green)" : isTail ? "var(--yellow)" : "var(--border2)"}`,
                        transition: "all 0.25s ease",
                        transform: isActive ? "scale(1.12)" : "scale(1)",
                        boxShadow: isActive ? "0 0 18px rgba(108,99,255,0.35)" : "none",
                        flexShrink: 0,
                        cursor: "default",
                      }}>
                        <span style={{
                          fontSize: 15,
                          fontWeight: 700,
                          fontFamily: "var(--font-geist-mono)",
                          color: isActive ? "var(--text)" : isHead ? "var(--green)" : isTail ? "var(--yellow)" : "var(--text)",
                        }}>
                          {node.value}
                        </span>
                        <span style={{ fontSize: 8.5, color: "var(--text3)", fontWeight: 500, marginTop: 2 }}>
                          {isHead ? "HEAD" : ""}{isTail && !isHead ? "TAIL" : ""}
                        </span>
                      </div>
                      {/* Next pointer field */}
                      <div style={{
                        width: 60,
                        height: 18,
                        borderRadius: 4,
                        background: "var(--bg)",
                        border: "1px solid var(--border)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 9,
                        fontFamily: "var(--font-geist-mono)",
                        color: "var(--text3)",
                      }}>
                        {isTail ? "NULL" : "next →"}
                      </div>
                    </div>

                    {/* Arrow */}
                    {!isTail && (
                      <svg width="36" height="30" style={{ flexShrink: 0 }}>
                        <defs>
                          <marker id={`ll-${idx}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                            <path d="M2 1L8 5L2 9" fill="none" stroke="var(--text3)" strokeWidth="1.5" />
                          </marker>
                        </defs>
                        <line x1="2" y1="15" x2="34" y2="15" stroke="var(--text3)" strokeWidth="1.5" markerEnd={`url(#ll-${idx})`} strokeDasharray="4 2" />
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
        <InfoSection title="COMPLEXITY">
          <ComplexityRow label="Insert Head" value="O(1)" />
          <ComplexityRow label="Insert Tail" value="O(n)" />
          <ComplexityRow label="Delete Head" value="O(1)" />
          <ComplexityRow label="Delete" value="O(n)" />
          <ComplexityRow label="Search" value="O(n)" />
          <ComplexityRow label="Space" value="O(n)" />
        </InfoSection>
        <InfoSection title="ABOUT">
          <p style={{ fontSize: 11.5, color: "var(--text2)", lineHeight: 1.65, margin: 0 }}>
            A <strong style={{ color: "var(--orange)" }}>Singly Linked List</strong> is a dynamic data structure where each node stores data and a reference to the next node.
          </p>
        </InfoSection>
        <InfoSection title="VS ARRAY">
          {[
            "✓ O(1) head insert/delete",
            "✓ Dynamic size",
            "✗ No random access",
            "✗ Extra pointer memory",
          ].map((u) => (
            <div key={u} style={{ fontSize: 11.5, color: u.startsWith("✓") ? "var(--green)" : "var(--red)", marginBottom: 4 }}>{u}</div>
          ))}
        </InfoSection>
      </div>

      <style>{`@keyframes llIn{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );

  return (
    <VisualizerLayout
      title="Linked List Visualizer"
      badge="SINGLY"
      controls={controls}
      stats={statsBar}
      canvas={canvas}
    />
  );
}
