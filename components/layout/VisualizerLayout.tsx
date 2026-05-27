"use client";
import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";

interface VisualizerLayoutProps {
  title: string;
  badge: string;
  controls: React.ReactNode;
  stats: React.ReactNode;
  canvas: React.ReactNode;
  infoPanel?: React.ReactNode;
}

export function VisualizerLayout({ title, badge, controls, stats, canvas, infoPanel }: VisualizerLayoutProps) {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden", background: "var(--bg)" }}>
      <Sidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{
          background: "var(--bg2)",
          borderBottom: "1px solid var(--border)",
          padding: "0 20px",
          height: 52,
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexShrink: 0,
        }}>
          <h1 style={{ fontSize: 16, fontWeight: 700, flex: 1, margin: 0 }}>{title}</h1>
          <span style={{
            background: "rgba(108,99,255,0.15)",
            color: "var(--accent3)",
            fontSize: 10,
            padding: "3px 8px",
            borderRadius: 20,
            border: "1px solid rgba(108,99,255,0.25)",
            fontWeight: 600,
            letterSpacing: "0.5px",
          }}>
            {badge}
          </span>
        </div>

        {/* Controls */}
        <div style={{
          background: "var(--bg2)",
          borderBottom: "1px solid var(--border)",
          padding: "10px 20px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 8,
          flexShrink: 0,
        }}>
          {controls}
        </div>

        {/* Stats */}
        <div style={{
          background: "var(--bg2)",
          borderBottom: "1px solid var(--border)",
          padding: "8px 20px",
          display: "flex",
          gap: 24,
          flexShrink: 0,
        }}>
          {stats}
        </div>

        {/* Viz + Info */}
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          <div style={{ flex: 1, background: "var(--bg)", position: "relative", overflow: "hidden" }}>
            {canvas}
          </div>
          {infoPanel}
        </div>
      </div>
    </div>
  );
}
