"use client";
import { useRef, useState } from "react";
import { VisualizerLayout } from "@/components/layout/VisualizerLayout";
import { Button, ComplexityRow, Divider, InfoSection, MessageBanner, Select, StatCard, TextInput } from "@/components/ui";
import { generateBFSSteps, generateDFSSteps, generateDijkstraSteps } from "@/lib/algorithms/graph";
import { DEFAULT_GRAPH_EDGES, DEFAULT_GRAPH_NODES } from "@/lib/constants";
import type { GraphEdge, GraphNode, GraphStep } from "@/lib/types";

type GraphAlgo = "bfs" | "dfs" | "dijkstra";

const ALGOS = [
  { value: "bfs", label: "BFS – Breadth First" },
  { value: "dfs", label: "DFS – Depth First" },
  { value: "dijkstra", label: "Dijkstra – Shortest Path" },
];

function nodeColor(state: string): { fill: string; stroke: string } {
  switch (state) {
    case "start": return { fill: "rgba(74,222,128,0.2)", stroke: "var(--green)" };
    case "end": return { fill: "rgba(248,113,113,0.2)", stroke: "var(--red)" };
    case "current": return { fill: "rgba(251,191,36,0.25)", stroke: "var(--yellow)" };
    case "path": return { fill: "rgba(74,222,128,0.28)", stroke: "var(--green)" };
    case "visited": return { fill: "rgba(108,99,255,0.22)", stroke: "var(--accent)" };
    default: return { fill: "var(--bg3)", stroke: "var(--border2)" };
  }
}

function edgeStroke(state: string): { color: string; width: number } {
  switch (state) {
    case "path": return { color: "var(--green)", width: 2.5 };
    case "active": return { color: "var(--accent)", width: 2.5 };
    default: return { color: "var(--border2)", width: 1.5 };
  }
}

export default function GraphPage() {
  const [algo, setAlgo] = useState<GraphAlgo>("bfs");
  const [nodes, setNodes] = useState<GraphNode[]>(DEFAULT_GRAPH_NODES.map((n) => ({ ...n, state: "default" as const })));
  const [edges, setEdges] = useState<GraphEdge[]>(DEFAULT_GRAPH_EDGES.map((e) => ({ ...e, state: "default" as const })));
  const [startNode, setStartNode] = useState("A");
  const [endNode, setEndNode] = useState("F");
  const [steps, setSteps] = useState<GraphStep[]>([]);
  const [stepIdx, setStepIdx] = useState(-1);
  const [running, setRunning] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"default" | "success" | "error" | "info">("default");
  const [visitedCount, setVisitedCount] = useState(0);
  const [pathStr, setPathStr] = useState("—");
  const [queueStr, setQueueStr] = useState("—");
  const runningRef = useRef(false);

  const reset = (keepNodes = false) => {
    runningRef.current = false;
    setRunning(false);
    setSteps([]);
    setStepIdx(-1);
    setVisitedCount(0);
    setPathStr("—");
    setQueueStr("—");
    setMessage("");
    if (!keepNodes) {
      setNodes(DEFAULT_GRAPH_NODES.map((n) => ({ ...n, state: "default" as const })));
      setEdges(DEFAULT_GRAPH_EDGES.map((e) => ({ ...e, state: "default" as const })));
    } else {
      setNodes((ns) => ns.map((n) => ({ ...n, state: "default" as const })));
      setEdges((es) => es.map((e) => ({ ...e, state: "default" as const })));
    }
  };

  const applyStep = (step: GraphStep, nodesCopy: GraphNode[], edgesCopy: GraphEdge[]) => {
    const start = startNode.toUpperCase();
    const end = endNode.toUpperCase();

    nodesCopy.forEach((n) => {
      if (n.id === start) n.state = "start";
      else if (n.id === end) n.state = "end";
      else if (step.visited.has(n.id)) n.state = "visited";
      else n.state = "default";
    });

    if (step.node) {
      const cur = nodesCopy.find((n) => n.id === step.node);
      if (cur && cur.state !== "start" && cur.state !== "end") cur.state = "current";
    }

    if (step.type === "done" && step.path && step.path.length > 1) {
      step.path.forEach((id) => {
        const n = nodesCopy.find((x) => x.id === id);
        if (n) n.state = "path";
      });
      for (let i = 0; i < step.path.length - 1; i++) {
        const e = edgesCopy.find((e) =>
          (e.from === step.path![i] && e.to === step.path![i + 1]) ||
          (e.from === step.path![i + 1] && e.to === step.path![i])
        );
        if (e) e.state = "path";
      }
      setPathStr(step.path.join(" → ") + (step.dist ? ` (cost: ${step.dist[end]})` : ""));
    }
  };

  const run = async () => {
    reset(true);
    const s = startNode.toUpperCase();
    const e = endNode.toUpperCase();
    if (!nodes.find((n) => n.id === s) || !nodes.find((n) => n.id === e)) {
      setMessage(`Node "${!nodes.find((n) => n.id === s) ? s : e}" not found.`);
      setMessageType("error");
      return;
    }

    let generated: GraphStep[];
    if (algo === "bfs") generated = generateBFSSteps(nodes, edges, s, e);
    else if (algo === "dfs") generated = generateDFSSteps(nodes, edges, s, e);
    else generated = generateDijkstraSteps(nodes, edges, s, e);

    setSteps(generated);
    setRunning(true);
    runningRef.current = true;

    for (let i = 0; i < generated.length; i++) {
      if (!runningRef.current) break;
      const step = generated[i];
      setStepIdx(i);

      const nodesCopy = nodes.map((n) => ({ ...n }));
      const edgesCopy = edges.map((e) => ({ ...e }));
      applyStep(step, nodesCopy, edgesCopy);
      setNodes(nodesCopy);
      setEdges(edgesCopy);
      setVisitedCount(step.visited.size);
      setQueueStr([...(step.queue || step.stack || [])].join(", ") || "—");
      setMessage(step.message);
      setMessageType(step.type === "done" ? (step.path?.length ? "success" : "error") : "default");

      if (step.type === "done") { setRunning(false); runningRef.current = false; return; }
      await new Promise((r) => setTimeout(r, 600));
    }
    setRunning(false);
    runningRef.current = false;
  };

  const stepForward = () => {
    const s = startNode.toUpperCase();
    const e = endNode.toUpperCase();
    let generated = steps;

    if (!generated.length) {
      if (algo === "bfs") generated = generateBFSSteps(nodes, edges, s, e);
      else if (algo === "dfs") generated = generateDFSSteps(nodes, edges, s, e);
      else generated = generateDijkstraSteps(nodes, edges, s, e);
      setSteps(generated);

      const nodesCopy = nodes.map((n) => ({ ...n }));
      const edgesCopy = edges.map((e) => ({ ...e }));
      applyStep(generated[0], nodesCopy, edgesCopy);
      setNodes(nodesCopy); setEdges(edgesCopy);
      setStepIdx(0);
      setMessage(generated[0].message);
      return;
    }

    const next = stepIdx + 1;
    if (next >= generated.length) return;

    const step = generated[next];
    const nodesCopy = nodes.map((n) => ({ ...n }));
    const edgesCopy = edges.map((e) => ({ ...e }));
    applyStep(step, nodesCopy, edgesCopy);
    setNodes(nodesCopy); setEdges(edgesCopy);
    setStepIdx(next);
    setVisitedCount(step.visited.size);
    setQueueStr([...(step.queue || step.stack || [])].join(", ") || "—");
    setMessage(step.message);
    setMessageType(step.type === "done" ? (step.path?.length ? "success" : "error") : "default");
  };

  const controls = (
    <>
      <Select label="Algorithm" value={algo} onChange={(e) => { setAlgo(e.target.value as GraphAlgo); reset(); }}>
        {ALGOS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
      </Select>
      <Divider />
      <TextInput label="FROM" value={startNode} onChange={(e) => setStartNode(e.target.value.toUpperCase())} style={{ width: 50 }} />
      <TextInput label="TO" value={endNode} onChange={(e) => setEndNode(e.target.value.toUpperCase())} style={{ width: 50 }} />
      <Divider />
      <Button variant="primary" onClick={run} disabled={running}>▶ Run</Button>
      <Button onClick={stepForward} disabled={running}>→ Step</Button>
      <Button variant="danger" onClick={() => reset()}>↺ Reset</Button>
    </>
  );

  const statsBar = (
    <>
      <StatCard label="VISITED" value={visitedCount} accent />
      <StatCard label="QUEUE / STACK" value={queueStr} accent />
      <StatCard label="PATH" value={pathStr} />
    </>
  );

  const canvas = (
    <div style={{ display: "flex", height: "100%", overflow: "hidden" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ flex: 1, position: "relative", overflow: "auto" }}>
          <svg width="620" height="420" style={{ display: "block" }}>
            <defs>
              <marker id="ga" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M2 1L8 5L2 9" fill="none" stroke="var(--border2)" strokeWidth="1.5" />
              </marker>
              <marker id="gp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M2 1L8 5L2 9" fill="none" stroke="var(--green)" strokeWidth="1.5" />
              </marker>
            </defs>

            {/* Edges */}
            {edges.map((edge, i) => {
              const from = nodes.find((n) => n.id === edge.from);
              const to = nodes.find((n) => n.id === edge.to);
              if (!from || !to) return null;
              const { color, width } = edgeStroke(edge.state);
              const mx = (from.x + to.x) / 2, my = (from.y + to.y) / 2;
              return (
                <g key={i}>
                  <line x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                    stroke={color} strokeWidth={width}
                    markerEnd={edge.state === "path" ? "url(#gp)" : "url(#ga)"}
                    style={{ transition: "stroke 0.3s, stroke-width 0.3s" }}
                  />
                  <text x={mx} y={my - 8} textAnchor="middle" fontSize={10}
                    fontFamily="var(--font-geist-mono)" fill="var(--text3)"
                    style={{ pointerEvents: "none" }}>{edge.weight}</text>
                </g>
              );
            })}

            {/* Nodes */}
            {nodes.map((node) => {
              const { fill, stroke } = nodeColor(node.state);
              return (
                <g key={node.id}>
                  <circle cx={node.x} cy={node.y} r={22}
                    fill={fill} stroke={stroke} strokeWidth={2}
                    style={{ transition: "all 0.25s", filter: node.state !== "default" ? `drop-shadow(0 0 8px ${stroke})` : "none" }}
                  />
                  <text x={node.x} y={node.y} textAnchor="middle" dominantBaseline="central"
                    fontSize={13} fontWeight={700} fontFamily="var(--font-geist-mono)"
                    fill="var(--text)" style={{ pointerEvents: "none" }}>{node.id}</text>
                </g>
              );
            })}
          </svg>

          {/* Legend */}
          <div style={{ position: "absolute", top: 12, right: 12, display: "flex", flexDirection: "column", gap: 4, background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 12px" }}>
            {[
              { color: "var(--green)", label: "Start / Path" },
              { color: "var(--red)", label: "End" },
              { color: "var(--yellow)", label: "Current" },
              { color: "var(--accent)", label: "Visited" },
            ].map(({ color, label }) => (
              <span key={label} style={{ fontSize: 10.5, color: "var(--text2)", display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, display: "inline-block" }} />{label}
              </span>
            ))}
          </div>
        </div>

        {message && (
          <div style={{ padding: "0 20px 12px", flexShrink: 0 }}>
            <MessageBanner message={message} type={messageType} />
          </div>
        )}
      </div>

      {/* Info panel */}
      <div style={{ width: 230, background: "var(--bg2)", borderLeft: "1px solid var(--border)", padding: 14, overflowY: "auto", flexShrink: 0 }}>
        <InfoSection title="COMPLEXITY">
          <ComplexityRow label="BFS Time" value="O(V + E)" />
          <ComplexityRow label="DFS Time" value="O(V + E)" />
          <ComplexityRow label="Dijkstra" value="O((V+E)logV)" />
          <ComplexityRow label="Space" value="O(V)" />
        </InfoSection>
        <InfoSection title="ALGORITHMS">
          <div style={{ fontSize: 11.5, color: "var(--text2)", lineHeight: 1.7 }}>
            <div style={{ marginBottom: 8 }}><strong style={{ color: "var(--accent3)" }}>BFS:</strong> Explores level by level using a queue. Finds shortest path in unweighted graphs.</div>
            <div style={{ marginBottom: 8 }}><strong style={{ color: "var(--blue)" }}>DFS:</strong> Explores as deep as possible using a stack/recursion. Good for cycle detection.</div>
            <div><strong style={{ color: "var(--green)" }}>Dijkstra:</strong> Finds shortest weighted path using a greedy priority queue approach.</div>
          </div>
        </InfoSection>
      </div>
    </div>
  );

  return (
    <VisualizerLayout
      title="Graph Visualizer"
      badge="BFS • DFS • DIJKSTRA"
      controls={controls}
      stats={statsBar}
      canvas={canvas}
    />
  );
}
