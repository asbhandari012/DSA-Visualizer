"use client";
import { useEffect, useRef, useState } from "react";
import { VisualizerLayout } from "@/components/layout/VisualizerLayout";
import { Button, ComplexityRow, Divider, InfoSection, MessageBanner, NumberInput, Select, StatCard } from "@/components/ui";
import type { BSTNodeType } from "@/lib/types";

// ─── BST Logic ────────────────────────────────────────────────────────────────
function insert(root: BSTNodeType | null, val: number): BSTNodeType {
  if (!root) return { value: val, left: null, right: null };
  if (val < root.value) return { ...root, left: insert(root.left, val) };
  if (val > root.value) return { ...root, right: insert(root.right, val) };
  return root;
}

function getHeight(n: BSTNodeType | null): number {
  if (!n) return 0;
  return 1 + Math.max(getHeight(n.left), getHeight(n.right));
}

function countNodes(n: BSTNodeType | null): number {
  if (!n) return 0;
  return 1 + countNodes(n.left) + countNodes(n.right);
}

type Position = { x: number; y: number; node: BSTNodeType };

function computePositions(node: BSTNodeType | null, depth: number, counter: { v: number }, hSpacing = 56, vSpacing = 72, topPad = 40): Position[] {
  if (!node) return [];
  const left = computePositions(node.left, depth + 1, counter, hSpacing, vSpacing, topPad);
  const pos: Position = { x: counter.v * hSpacing + 30, y: depth * vSpacing + topPad, node };
  counter.v++;
  const right = computePositions(node.right, depth + 1, counter, hSpacing, vSpacing, topPad);
  return [...left, pos, ...right];
}

function inorder(n: BSTNodeType | null): number[] {
  if (!n) return [];
  return [...inorder(n.left), n.value, ...inorder(n.right)];
}
function preorder(n: BSTNodeType | null): number[] {
  if (!n) return [];
  return [n.value, ...preorder(n.left), ...preorder(n.right)];
}
function postorder(n: BSTNodeType | null): number[] {
  if (!n) return [];
  return [...postorder(n.left), ...postorder(n.right), n.value];
}
function levelorder(n: BSTNodeType | null): number[] {
  if (!n) return [];
  const res: number[] = [], queue = [n];
  while (queue.length) { const cur = queue.shift()!; res.push(cur.value); if (cur.left) queue.push(cur.left); if (cur.right) queue.push(cur.right); }
  return res;
}

const TRAVERSALS = [
  { value: "inorder", label: "Inorder (L→N→R)" },
  { value: "preorder", label: "Preorder (N→L→R)" },
  { value: "postorder", label: "Postorder (L→R→N)" },
  { value: "levelorder", label: "Level Order (BFS)" },
];

export default function TreePage() {
  const [root, setRoot] = useState<BSTNodeType | null>(null);
  const [inputVal, setInputVal] = useState(50);
  const [traversalType, setTraversalType] = useState("inorder");
  const [highlighted, setHighlighted] = useState<Set<number>>(new Set());
  const [traversalOrder, setTraversalOrder] = useState<number[]>([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"default" | "success" | "error" | "info">("default");
  const svgRef = useRef<SVGSVGElement>(null);
  const traversalRef = useRef(false);

  const flash = (msg: string, type: typeof messageType) => {
    setMessage(msg); setMessageType(type);
    setTimeout(() => setMessage(""), 3000);
  };

  const doInsert = () => {
    if (isNaN(inputVal)) return;
    setRoot((r) => insert(r, inputVal));
    flash(`Inserted ${inputVal} into BST.`, "success");
  };

  const doSearch = () => {
    if (!root) { flash("Tree is empty!", "error"); return; }
    const path = new Set<number>();
    let cur: BSTNodeType | null = root;
    while (cur) {
      path.add(cur.value);
      if (inputVal === cur.value) { setHighlighted(path); flash(`Found ${inputVal} in BST!`, "success"); return; }
      if (inputVal < cur.value) cur = cur.left; else cur = cur.right;
    }
    setHighlighted(path);
    flash(`${inputVal} not found in BST.`, "error");
    setTimeout(() => setHighlighted(new Set()), 1500);
  };

  const doClear = () => { setRoot(null); setHighlighted(new Set()); setTraversalOrder([]); flash("Tree cleared.", "default"); };

  const runTraversal = async () => {
    if (!root) { flash("Tree is empty!", "error"); return; }
    traversalRef.current = true;
    let order: number[] = [];
    if (traversalType === "inorder") order = inorder(root);
    else if (traversalType === "preorder") order = preorder(root);
    else if (traversalType === "postorder") order = postorder(root);
    else order = levelorder(root);
    setTraversalOrder(order);
    setHighlighted(new Set());

    for (let i = 0; i < order.length; i++) {
      if (!traversalRef.current) break;
      setHighlighted(new Set(order.slice(0, i + 1)));
      await new Promise((r) => setTimeout(r, 450));
    }
    traversalRef.current = false;
  };

  const positions = root ? computePositions(root, 0, { v: 0 }) : [];
  const maxX = positions.length ? Math.max(...positions.map((p) => p.x)) + 60 : 200;
  const maxY = positions.length ? Math.max(...positions.map((p) => p.y)) + 60 : 100;

  const posMap = new Map<number, Position>();
  positions.forEach((p) => posMap.set(p.node.value, p));

  function renderEdges(node: BSTNodeType | null): React.ReactNode {
    if (!node) return null;
    const pos = posMap.get(node.value);
    if (!pos) return null;
    return (
      <>
        {node.left && posMap.get(node.left.value) && (
          <line
            x1={pos.x} y1={pos.y}
            x2={posMap.get(node.left.value)!.x} y2={posMap.get(node.left.value)!.y}
            stroke={highlighted.has(node.left.value) ? "var(--accent)" : "var(--border2)"}
            strokeWidth={highlighted.has(node.left.value) ? 2 : 1.5}
            style={{ transition: "stroke 0.2s" }}
          />
        )}
        {node.right && posMap.get(node.right.value) && (
          <line
            x1={pos.x} y1={pos.y}
            x2={posMap.get(node.right.value)!.x} y2={posMap.get(node.right.value)!.y}
            stroke={highlighted.has(node.right.value) ? "var(--accent)" : "var(--border2)"}
            strokeWidth={highlighted.has(node.right.value) ? 2 : 1.5}
            style={{ transition: "stroke 0.2s" }}
          />
        )}
        {renderEdges(node.left)}
        {renderEdges(node.right)}
      </>
    );
  }

  const controls = (
    <>
      <NumberInput label="VALUE" value={inputVal} onChange={(e) => setInputVal(Number(e.target.value))} onKeyDown={(e) => e.key === "Enter" && doInsert()} />
      <Button variant="primary" onClick={doInsert}>+ Insert</Button>
      <Button variant="success" onClick={doSearch}>Search</Button>
      <Button variant="danger" onClick={doClear}>Clear</Button>
      <Divider />
      <Select label="Traversal" value={traversalType} onChange={(e) => setTraversalType(e.target.value)}>
        {TRAVERSALS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
      </Select>
      <Button variant="success" onClick={runTraversal}>▶ Traverse</Button>
    </>
  );

  const statsBar = (
    <>
      <StatCard label="NODES" value={countNodes(root)} accent />
      <StatCard label="HEIGHT" value={getHeight(root)} accent />
      <StatCard label="TRAVERSAL" value={traversalOrder.length ? traversalOrder.join(" → ") : "—"} />
    </>
  );

  const canvas = (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ flex: 1, overflow: "auto", position: "relative" }}>
          {!root ? (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "var(--text3)", fontSize: 13 }}>
              Insert values to build the BST
            </div>
          ) : (
            <svg ref={svgRef} viewBox={`0 0 ${maxX} ${maxY}`} width={Math.max(maxX, 600)} height={Math.max(maxY, 300)} style={{ padding: 8 }}>
              {renderEdges(root)}
              {positions.map(({ x, y, node }) => {
                const isH = highlighted.has(node.value);
                return (
                  <g key={node.value}>
                    <circle cx={x} cy={y} r={22}
                      fill={isH ? "rgba(108,99,255,0.3)" : "var(--bg3)"}
                      stroke={isH ? "var(--accent)" : "var(--border2)"}
                      strokeWidth={isH ? 2 : 1.5}
                      style={{ transition: "all 0.25s" }}
                    />
                    <text x={x} y={y} textAnchor="middle" dominantBaseline="central"
                      fontSize={12} fontWeight={700} fill={isH ? "var(--accent3)" : "var(--text)"}
                      fontFamily="var(--font-geist-mono)" style={{ pointerEvents: "none" }}>
                      {node.value}
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>

        {message && (
          <div style={{ padding: "0 20px 12px", flexShrink: 0 }}>
            <MessageBanner message={message} type={messageType} />
          </div>
        )}
      </div>

      {/* Info panel */}
      <div style={{ width: 230, background: "var(--bg2)", borderLeft: "1px solid var(--border)", padding: 14, overflowY: "auto", flexShrink: 0 }}>
        <InfoSection title="BST OPERATIONS">
          <ComplexityRow label="Insert (avg)" value="O(log n)" />
          <ComplexityRow label="Search (avg)" value="O(log n)" />
          <ComplexityRow label="Insert (worst)" value="O(n)" />
          <ComplexityRow label="Space" value="O(n)" />
        </InfoSection>
        <InfoSection title="TRAVERSALS">
          <div style={{ fontSize: 11.5, color: "var(--text2)", lineHeight: 1.8 }}>
            <div><strong style={{ color: "var(--pink)" }}>Inorder:</strong> L → N → R (sorted output)</div>
            <div><strong style={{ color: "var(--blue)" }}>Preorder:</strong> N → L → R</div>
            <div><strong style={{ color: "var(--orange)" }}>Postorder:</strong> L → R → N</div>
            <div><strong style={{ color: "var(--green)" }}>Level Order:</strong> BFS, level by level</div>
          </div>
        </InfoSection>
      </div>
    </div>
  );

  return (
    <VisualizerLayout
      title="BST Visualizer"
      badge="BINARY SEARCH TREE"
      controls={controls}
      stats={statsBar}
      canvas={canvas}
    />
  );
}
