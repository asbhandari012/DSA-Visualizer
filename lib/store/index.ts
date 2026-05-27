"use client";
import { create } from "zustand";
import type { SortAlgorithm, SearchAlgorithm, GraphAlgorithm } from "../types";

interface AnimationState {
  isRunning: boolean;
  isPaused: boolean;
  speed: number; // 1-10
  stepMode: boolean;
  setRunning: (v: boolean) => void;
  setPaused: (v: boolean) => void;
  setSpeed: (v: number) => void;
  setStepMode: (v: boolean) => void;
  reset: () => void;
}

export const useAnimationStore = create<AnimationState>((set) => ({
  isRunning: false,
  isPaused: false,
  speed: 5,
  stepMode: false,
  setRunning: (v) => set({ isRunning: v }),
  setPaused: (v) => set({ isPaused: v }),
  setSpeed: (v) => set({ speed: v }),
  setStepMode: (v) => set({ stepMode: v }),
  reset: () => set({ isRunning: false, isPaused: false }),
}));

interface SortState {
  algorithm: SortAlgorithm;
  arraySize: number;
  comparisons: number;
  swaps: number;
  arrayAccesses: number;
  setAlgorithm: (a: SortAlgorithm) => void;
  setArraySize: (n: number) => void;
  setStats: (c: number, s: number, a: number) => void;
  resetStats: () => void;
}

export const useSortStore = create<SortState>((set) => ({
  algorithm: "bubble",
  arraySize: 30,
  comparisons: 0,
  swaps: 0,
  arrayAccesses: 0,
  setAlgorithm: (a) => set({ algorithm: a }),
  setArraySize: (n) => set({ arraySize: n }),
  setStats: (c, s, a) => set({ comparisons: c, swaps: s, arrayAccesses: a }),
  resetStats: () => set({ comparisons: 0, swaps: 0, arrayAccesses: 0 }),
}));

interface SearchState {
  algorithm: SearchAlgorithm;
  target: number;
  steps: number;
  currentIndex: number;
  status: string;
  setAlgorithm: (a: SearchAlgorithm) => void;
  setTarget: (t: number) => void;
  setSteps: (s: number) => void;
  setCurrentIndex: (i: number) => void;
  setStatus: (s: string) => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  algorithm: "linear",
  target: 42,
  steps: 0,
  currentIndex: -1,
  status: "Ready",
  setAlgorithm: (a) => set({ algorithm: a }),
  setTarget: (t) => set({ target: t }),
  setSteps: (s) => set({ steps: s }),
  setCurrentIndex: (i) => set({ currentIndex: i }),
  setStatus: (s) => set({ status: s }),
}));

interface GraphState {
  algorithm: GraphAlgorithm;
  startNode: string;
  endNode: string;
  visitedCount: number;
  path: string;
  setAlgorithm: (a: GraphAlgorithm) => void;
  setStartNode: (n: string) => void;
  setEndNode: (n: string) => void;
  setVisitedCount: (n: number) => void;
  setPath: (p: string) => void;
}

export const useGraphStore = create<GraphState>((set) => ({
  algorithm: "bfs",
  startNode: "A",
  endNode: "F",
  visitedCount: 0,
  path: "-",
  setAlgorithm: (a) => set({ algorithm: a }),
  setStartNode: (n) => set({ startNode: n }),
  setEndNode: (n) => set({ endNode: n }),
  setVisitedCount: (n) => set({ visitedCount: n }),
  setPath: (p) => set({ path: p }),
}));
