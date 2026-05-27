"use client";
import { useRef, useState } from "react";
import { VisualizerLayout } from "@/components/layout/VisualizerLayout";
import { AlgorithmPanel } from "@/components/shared/AlgorithmPanel";
import { Button, Divider, MessageBanner, NumberInput, Select, Slider, StatCard } from "@/components/ui";
import { getSearchSteps, SEARCH_INFO } from "@/lib/algorithms/searching";
import type { SearchAlgorithm, SearchStep } from "@/lib/types";
import { randomArray, sortedArray, speedToDelay } from "@/lib/utils";

const ALGORITHMS: { value: SearchAlgorithm; label: string }[] = [
  { value: "linear", label: "Linear Search" },
  { value: "binary", label: "Binary Search" },
];

function getItemColor(i: number, step: SearchStep | null): { bg: string; border: string; color: string; scale: number; glow: string } {
  const def = { bg: "var(--bg3)", border: "var(--border2)", color: "var(--text2)", scale: 1, glow: "none" };
  if (!step) return def;
  if (step.found && i === step.index) return { bg: "rgba(74,222,128,0.15)", border: "var(--green)", color: "var(--green)", scale: 1.2, glow: "0 0 20px rgba(74,222,128,0.4)" };
  if (i === step.index) return { bg: "rgba(251,191,36,0.15)", border: "var(--yellow)", color: "var(--yellow)", scale: 1.15, glow: "0 0 16px rgba(251,191,36,0.35)" };
  if (step.eliminated?.includes(i)) return { bg: "var(--bg)", border: "var(--border)", color: "var(--text3)", scale: 1, glow: "none" };
  if (step.visited?.includes(i)) return { bg: "rgba(108,99,255,0.12)", border: "var(--accent)", color: "var(--accent3)", scale: 1, glow: "none" };
  // Binary: show active range
  if (step.low !== undefined && step.high !== undefined) {
    if (i < (step.low ?? 0) || i > (step.high ?? 999)) {
      return { bg: "var(--bg)", border: "var(--border)", color: "var(--text3)", scale: 1, glow: "none" };
    }
  }
  return def;
}

export default function SearchingPage() {
  const [algo, setAlgo] = useState<SearchAlgorithm>("linear");
  const [target, setTarget] = useState(42);
  const [speed, setSpeed] = useState(5);
  const [array, setArray] = useState<number[]>(() => sortedArray(20));
  const [stepIdx, setStepIdx] = useState(-1);
  const [steps, setSteps] = useState<SearchStep[]>([]);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState("Ready");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"default" | "success" | "error">("default");
  const runningRef = useRef(false);

  const currentStep = steps[stepIdx] ?? null;

  const generate = (a?: SearchAlgorithm) => {
    const chosen = a ?? algo;
    const arr = chosen === "binary" ? sortedArray(20) : randomArray(20);
    setArray(arr);
    setSteps([]);
    setStepIdx(-1);
    setStatus("Ready");
    setMessage("");
    runningRef.current = false;
    setRunning(false);
  };

  const onAlgoChange = (a: SearchAlgorithm) => {
    setAlgo(a);
    generate(a);
  };

  const run = async () => {
    const arr = algo === "binary" ? sortedArray(20) : randomArray(20);
    setArray(arr);
    const generated = getSearchSteps(algo, arr, target);
    setSteps(generated);
    setStepIdx(0);
    setRunning(true);
    setStatus("Searching...");
    runningRef.current = true;

    for (let i = 0; i < generated.length; i++) {
      if (!runningRef.current) break;
      setStepIdx(i);
      setMessage(generated[i].message);
      setMessageType(generated[i].found ? "success" : generated[i].notFound ? "error" : "default");
      if (generated[i].done) {
        setStatus(generated[i].found ? "Found! ✓" : "Not Found ✗");
        break;
      }
      await new Promise((r) => setTimeout(r, speedToDelay(speed)));
    }
    setRunning(false);
    runningRef.current = false;
  };

  const stepForward = () => {
    if (!steps.length) {
      const arr = algo === "binary" ? sortedArray(20) : randomArray(20);
      setArray(arr);
      const generated = getSearchSteps(algo, arr, target);
      setSteps(generated);
      setStepIdx(0);
      setMessage(generated[0].message);
      setMessageType("default");
      setStatus(`Step 1 / ${generated.length}`);
      return;
    }
    const next = stepIdx + 1;
    if (next < steps.length) {
      setStepIdx(next);
      setMessage(steps[next].message);
      setMessageType(steps[next].found ? "success" : steps[next].notFound ? "error" : "default");
      setStatus(steps[next].done ? (steps[next].found ? "Found! ✓" : "Not Found ✗") : `Step ${next + 1} / ${steps.length}`);
    }
  };

  const controls = (
    <>
      <Select label="Algorithm" value={algo} onChange={(e) => onAlgoChange(e.target.value as SearchAlgorithm)}>
        {ALGORITHMS.map((a) => <option key={a.value} value={a.value}>{a.label}</option>)}
      </Select>
      <Divider />
      <NumberInput label="TARGET" value={target} min={1} max={99} onChange={(e) => setTarget(Number(e.target.value))} />
      <Divider />
      <Button variant="primary" onClick={run} disabled={running}>▶ Start</Button>
      <Button onClick={stepForward} disabled={running}>→ Step</Button>
      <Button variant="danger" onClick={() => generate()}>↺ Reset</Button>
      <Button onClick={() => generate()} disabled={running}>⟳ New Array</Button>
      <Divider />
      <Slider label="SPEED" min={1} max={10} value={speed} onChange={setSpeed} />
    </>
  );

  const statsBar = (
    <>
      <StatCard label="STEPS" value={stepIdx >= 0 ? stepIdx + 1 : 0} accent />
      <StatCard label="TARGET" value={target} accent />
      <StatCard label="ARRAY SIZE" value={array.length} />
      <StatCard label="STATUS" value={status} />
    </>
  );

  const canvas = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 6, padding: "20px 16px" }}>
        {array.map((val, i) => {
          const style = getItemColor(i, currentStep);
          return (
            <div
              key={i}
              style={{
                width: 52,
                height: 52,
                borderRadius: 10,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
                fontWeight: 700,
                fontFamily: "var(--font-geist-mono)",
                background: style.bg,
                border: `2px solid ${style.border}`,
                color: style.color,
                transform: `scale(${style.scale})`,
                boxShadow: style.glow,
                transition: "all 0.2s ease",
                flexShrink: 0,
              }}
            >
              {val}
              <span style={{ fontSize: 8.5, color: "var(--text3)", fontWeight: 400, marginTop: 1 }}>[{i}]</span>
            </div>
          );
        })}
      </div>

      {/* Range indicator for binary search */}
      {algo === "binary" && currentStep && (
        <div style={{ padding: "0 16px 8px", display: "flex", gap: 10, justifyContent: "center", flexShrink: 0 }}>
          {currentStep.low !== undefined && (
            <span style={{ fontSize: 11, color: "var(--green)", fontFamily: "var(--font-geist-mono)", background: "rgba(74,222,128,0.1)", border: "1px solid rgba(74,222,128,0.3)", padding: "2px 8px", borderRadius: 6 }}>
              lo = {currentStep.low}
            </span>
          )}
          {currentStep.index >= 0 && (
            <span style={{ fontSize: 11, color: "var(--yellow)", fontFamily: "var(--font-geist-mono)", background: "rgba(251,191,36,0.1)", border: "1px solid rgba(251,191,36,0.3)", padding: "2px 8px", borderRadius: 6 }}>
              mid = {currentStep.index}
            </span>
          )}
          {currentStep.high !== undefined && (
            <span style={{ fontSize: 11, color: "var(--red)", fontFamily: "var(--font-geist-mono)", background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.3)", padding: "2px 8px", borderRadius: 6 }}>
              hi = {currentStep.high}
            </span>
          )}
        </div>
      )}

      {/* Message */}
      {message && (
        <div style={{ padding: "0 16px 12px", flexShrink: 0 }}>
          <MessageBanner message={message} type={messageType} />
        </div>
      )}

      {/* Legend */}
      <div style={{ padding: "0 16px 12px", display: "flex", gap: 10, justifyContent: "center", flexShrink: 0 }}>
        {[
          { color: "var(--yellow)", label: "Active" },
          { color: "var(--accent3)", label: "Visited" },
          { color: "var(--green)", label: "Found" },
          { color: "var(--text3)", label: "Eliminated" },
        ].map(({ color, label }) => (
          <span key={label} style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--text2)", fontSize: 10.5 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: color, display: "inline-block" }} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <VisualizerLayout
      title="Searching Visualizer"
      badge="2 ALGORITHMS"
      controls={controls}
      stats={statsBar}
      canvas={canvas}
      infoPanel={<AlgorithmPanel info={SEARCH_INFO[algo]} />}
    />
  );
}
