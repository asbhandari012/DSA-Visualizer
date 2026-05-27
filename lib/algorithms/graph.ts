import type { GraphNode, GraphEdge, GraphStep } from "../types";

function buildAdjList(nodes: GraphNode[], edges: GraphEdge[]): Record<string, { id: string; weight: number }[]> {
  const adj: Record<string, { id: string; weight: number }[]> = {};
  nodes.forEach((n) => (adj[n.id] = []));
  edges.forEach((e) => {
    adj[e.from]?.push({ id: e.to, weight: e.weight });
    adj[e.to]?.push({ id: e.from, weight: e.weight });
  });
  return adj;
}

export function generateBFSSteps(nodes: GraphNode[], edges: GraphEdge[], start: string, end: string): GraphStep[] {
  const steps: GraphStep[] = [];
  const adj = buildAdjList(nodes, edges);
  const visited = new Set<string>();
  const parent: Record<string, string> = {};
  const queue = [start];
  visited.add(start);

  while (queue.length) {
    const cur = queue.shift()!;
    steps.push({ type: "visit", node: cur, visited: new Set(visited), queue: [...queue], message: `Visiting ${cur}` });
    if (cur === end) break;
    for (const nb of adj[cur] || []) {
      if (!visited.has(nb.id)) {
        visited.add(nb.id);
        parent[nb.id] = cur;
        queue.push(nb.id);
        steps.push({ type: "discover", node: nb.id, from: cur, visited: new Set(visited), queue: [...queue], message: `Discovered ${nb.id} from ${cur}` });
      }
    }
  }

  const path: string[] = [];
  let c: string | undefined = end;
  while (c) { path.unshift(c); c = parent[c]; }
  steps.push({ type: "done", visited: new Set(visited), path: path[0] === start ? path : [], message: path[0] === start ? `Path: ${path.join(" → ")}` : "No path found" });
  return steps;
}

export function generateDFSSteps(nodes: GraphNode[], edges: GraphEdge[], start: string, end: string): GraphStep[] {
  const steps: GraphStep[] = [];
  const adj = buildAdjList(nodes, edges);
  const visited = new Set<string>();
  const parent: Record<string, string> = {};
  const stack = [start];

  while (stack.length) {
    const cur = stack.pop()!;
    if (visited.has(cur)) continue;
    visited.add(cur);
    steps.push({ type: "visit", node: cur, visited: new Set(visited), stack: [...stack], message: `Visiting ${cur}` });
    if (cur === end) break;
    for (const nb of [...(adj[cur] || [])].reverse()) {
      if (!visited.has(nb.id)) {
        parent[nb.id] = cur;
        stack.push(nb.id);
      }
    }
  }

  const path: string[] = [];
  let c: string | undefined = end;
  while (c) { path.unshift(c); c = parent[c]; }
  steps.push({ type: "done", visited: new Set(visited), path: path[0] === start ? path : [], message: path[0] === start ? `Path: ${path.join(" → ")}` : "No path found" });
  return steps;
}

export function generateDijkstraSteps(nodes: GraphNode[], edges: GraphEdge[], start: string, end: string): GraphStep[] {
  const steps: GraphStep[] = [];
  const adj = buildAdjList(nodes, edges);
  const dist: Record<string, number> = {};
  const prev: Record<string, string> = {};
  const unvisited = new Set(nodes.map((n) => n.id));
  nodes.forEach((n) => (dist[n.id] = Infinity));
  dist[start] = 0;

  while (unvisited.size) {
    let cur: string | null = null;
    unvisited.forEach((n) => { if (!cur || dist[n] < dist[cur!]) cur = n; });
    if (!cur || dist[cur] === Infinity) break;
    unvisited.delete(cur);
    const visited = new Set(nodes.map((n) => n.id).filter((n) => !unvisited.has(n)));
    steps.push({ type: "visit", node: cur, visited, dist: { ...dist }, message: `Visit ${cur}, dist=${dist[cur]}` });
    if (cur === end) break;
    for (const nb of adj[cur] || []) {
      const alt = dist[cur] + nb.weight;
      if (alt < dist[nb.id]) {
        dist[nb.id] = alt;
        prev[nb.id] = cur;
        steps.push({ type: "relax", node: nb.id, from: cur, visited, dist: { ...dist }, message: `Relax edge ${cur}→${nb.id}: dist=${alt}` });
      }
    }
  }

  const path: string[] = [];
  let c: string | undefined = end;
  while (c) { path.unshift(c); c = prev[c]; }
  const finalVisited = new Set(nodes.map((n) => n.id).filter((n) => !unvisited.has(n)));
  const found = path[0] === start;
  steps.push({ type: "done", visited: finalVisited, path: found ? path : [], dist, message: found ? `Shortest path: ${path.join(" → ")} (cost: ${dist[end]})` : "No path found" });
  return steps;
}
