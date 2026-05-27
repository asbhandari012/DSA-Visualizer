"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { VisualizerLayout } from "@/components/layout/VisualizerLayout";
import { AlgorithmPanel } from "@/components/shared/AlgorithmPanel";
import { Button, Divider, Select, Slider, StatCard } from "@/components/ui";
import { getStepsForAlgorithm, SORT_INFO } from "@/lib/algorithms/sorting";
import type { SortAlgorithm, SortStep } from "@/lib/types";
import { randomArray, speedToDelay, getBarGradient } from "@/lib/utils";

const ALGORITHMS: { value: SortAlgorithm; label: string }[] = [
  { value: "bubble", label: "Bubble Sort" },
  { value: "selection", label: "Selection Sort" },
  { value: "insertion", label: "Insertion Sort" },
  { value: "merge", label: "Merge Sort" },
  { value: "quick", label: "Quick Sort" },
  { value: "heap", label: "Heap Sort" },
];

function getBarState(index: number, step: SortStep | null): string {
  if (!step) return "default";
  if (step.type === "done") return step.sortedIndices.includes(index) ? "sorted" : "default";
  if (step.sortedIndices.includes(index)) return "sorted";
  if (step.indices?.includes(index)) return step.type === "compare" ? "comparing" : "swapping";
  return "default";
}

export default function SortingPage() {
  const [algo, setAlgo] = useState<SortAlgorithm>("bubble");
  const [arraySize, setArraySize] = useState(32);
  const [speed, setSpeed] = useState(5);
  const [array, setArray] = useState<number[]>(() => randomArray(32));
  const [stepIdx, setStepIdx] = useState(-1);
  const [steps, setSteps] = useState<SortStep[]>([]);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState("Ready");
  const pausedRef = useRef(false);
  const runningRef = useRef(false);

  const currentStep = steps[stepIdx] ?? null;
  const stats = currentStep ? { comparisons: currentStep.comparisons, swaps: currentStep.swaps } : { comparisons: 0, swaps: 0 };

  const generate = useCallback(() => {
    const arr = randomArray(arraySize);
    setArray(arr);
    setSteps([]);
    setStepIdx(-1);
    setRunning(false);
    setPaused(false);
    setStatus("Ready");
    runningRef.current = false;
  }, [arraySize]);

  useEffect(() => { generate(); }, [arraySize]);

  const onAlgoChange = (a: SortAlgorithm) => {
    setAlgo(a);
    setSteps([]);
    setStepIdx(-1);
    setRunning(false);
    setPaused(false);
    setStatus("Ready");
    runningRef.current = false;
  };

  const start = async () => {
    const arr = randomArray(arraySize);
    setArray(arr);
    const generated = getStepsForAlgorithm(algo, arr);
    setSteps(generated);
    setStepIdx(0);
    setRunning(true);
    setPaused(false);
    setStatus("Running...");
    runningRef.current = true;
    pausedRef.current = false;

    for (let i = 0; i < generated.length; i++) {
      if (!runningRef.current) break;
      while (pausedRef.current) await new Promise((r) => setTimeout(r, 50));
      setStepIdx(i);
      if (generated[i].type === "done") {
        setStatus("Sorted! ✓");
        setRunning(false);
        runningRef.current = false;
        return;
      }
      await new Promise((r) => setTimeout(r, speedToDelay(speed)));
    }
    setRunning(false);
    runningRef.current = false;
  };

  const pause = () => {
    if (paused) {
      pausedRef.current = false;
      setPaused(false);
      setStatus("Running...");
    } else {
      pausedRef.current = true;
      setPaused(true);
      setStatus("Paused");
    }
  };

  const reset = () => {
    runningRef.current = false;
    pausedRef.current = false;
    generate();
  };

  const stepForward = () => {
    if (!steps.length) {
      const arr = randomArray(arraySize);
      setArray(arr);
      const generated = getStepsForAlgorithm(algo, arr);
      setSteps(generated);
      setStepIdx(0);
      setStatus(`Step 1 / ${generated.length}`);
      return;
    }
    const next = stepIdx + 1;
    if (next < steps.length) {
      setStepIdx(next);
      setStatus(`Step ${next + 1} / ${steps.length}`);
      if (steps[next].type === "done") setStatus("Sorted! ✓");
    }
  };

  // Current display array
  const displayArray = currentStep ? currentStep.array : array;
  const maxVal = Math.max(...displayArray, 1);

  const controls = (
    <>
      <Select label="Algorithm" value={algo} onChange={(e) => onAlgoChange(e.target.value as SortAlgorithm)}>
        {ALGORITHMS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
      </Select>
      <Divider />
      <Button variant="primary" onClick={start} disabled={running}>▶ Start</Button>
      <Button onClick={pause} disabled={!running}>{paused ? "▶ Resume" : "⏸ Pause"}</Button>
      <Button onClick={stepForward} disabled={running && !paused}>→ Step</Button>
      <Button variant="danger" onClick={reset}>↺ Reset</Button>
      <Button onClick={generate} disabled={running}>⟳ New Array</Button>
      <Divider />
      <Slider label="SIZE" min={10} max={60} value={arraySize} onChange={setArraySize} />
      <Slider label="SPEED" min={1} max={10} value={speed} onChange={setSpeed} />
    </>
  );

  const statsBar = (
    <>
      <StatCard label="COMPARISONS" value={stats.comparisons} accent />
      <StatCard label="SWAPS" value={stats.swaps} accent />
      <StatCard label="STEP" value={stepIdx >= 0 ? `${stepIdx + 1} / ${steps.length}` : "-"} />
      <StatCard label="STATUS" value={status} />
    </>
  );

  const canvas = (
    <div style={{
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
      height: "100%",
      gap: 2,
      padding: "24px 20px 48px",
      overflow: "hidden",
    }}>
      {displayArray.map((val, i) => {
        const state = getBarState(i, currentStep);
        const heightPct = (val / maxVal) * 100;
        return (
          <div
            key={i}
            title={`${val}`}
            style={{
              flex: 1,
              maxWidth: 40,
              minWidth: 3,
              height: `${heightPct}%`,
              minHeight: 4,
              borderRadius: "3px 3px 0 0",
              background: getBarGradient(state),
              transition: "height 0.06s ease, background 0.08s ease",
              position: "relative",
            }}
          />
        );
      })}
      {/* Color legend */}
      <div style={{
        position: "absolute",
        bottom: 14,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: 12,
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderRadius: 8,
        padding: "5px 12px",
        fontSize: 10.5,
        fontWeight: 500,
      }}>
        {[
          { color: "var(--accent3)", label: "Default" },
          { color: "var(--yellow)", label: "Comparing" },
          { color: "var(--red)", label: "Swapping" },
          { color: "var(--orange)", label: "Current" },
          { color: "var(--green)", label: "Sorted" },
        ].map(({ color, label }) => (
          <span key={label} style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--text2)" }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: color, display: "inline-block" }} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <VisualizerLayout
      title="Sorting Visualizer"
      badge="6 ALGORITHMS"
      controls={controls}
      stats={statsBar}
      canvas={canvas}
      infoPanel={<AlgorithmPanel info={SORT_INFO[algo]} />}
    />
  );
}
