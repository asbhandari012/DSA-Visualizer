export type SortAlgorithm = "bubble" | "selection" | "insertion" | "merge" | "quick" | "heap";
export type SearchAlgorithm = "linear" | "binary";
export type TraversalType = "inorder" | "preorder" | "postorder" | "levelorder";
export type GraphAlgorithm = "bfs" | "dfs" | "dijkstra";

export type BarState = "default" | "comparing" | "swapping" | "sorted" | "current" | "pivot";
export type SearchItemState = "default" | "active" | "visited" | "found" | "eliminated";
export type NodeState = "default" | "active" | "visited" | "found" | "start" | "end" | "path" | "current";

export interface Bar {
  value: number;
  state: BarState;
}

export interface SortStep {
  type: "compare" | "swap" | "set" | "sorted" | "done";
  indices?: number[];
  sortedIndices: number[];
  array: number[];
  message?: string;
  comparisons: number;
  swaps: number;
}

export interface SearchStep {
  index: number;
  low?: number;
  high?: number;
  eliminated: number[];
  visited: number[];
  message: string;
  found: boolean;
  notFound?: boolean;
  done?: boolean;
}

export interface AlgorithmInfo {
  name: string;
  timeComplexity: { best: string; average: string; worst: string };
  spaceComplexity: string;
  description: string;
  stable: boolean;
  useCases: string[];
  code: { javascript: string; python: string; java: string };
}

export interface BSTNodeType {
  value: number;
  left: BSTNodeType | null;
  right: BSTNodeType | null;
  x?: number;
  y?: number;
  state?: NodeState;
}

export interface GraphNode {
  id: string;
  x: number;
  y: number;
  state: NodeState;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight: number;
  state: "default" | "active" | "path";
}

export interface GraphStep {
  type: "visit" | "discover" | "relax" | "done";
  node?: string;
  from?: string;
  visited: Set<string>;
  queue?: string[];
  stack?: string[];
  path?: string[];
  dist?: Record<string, number>;
  message: string;
}

export interface LinkedListNode {
  value: string;
  id: string;
  state: "default" | "active" | "highlight";
}

export interface StackItem {
  value: string;
  id: string;
}

export interface QueueItem {
  value: string;
  id: string;
}
