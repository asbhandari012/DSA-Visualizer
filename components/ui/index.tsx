"use client";
import React from "react";
import { cn } from "@/lib/utils";

// ─── Button ───────────────────────────────────────────────────────────────────
type ButtonVariant = "default" | "primary" | "danger" | "success" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: "sm" | "md";
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  default: { background: "var(--bg3)", color: "var(--text2)", border: "1px solid var(--border2)" },
  primary: { background: "var(--accent)", color: "#fff", border: "1px solid var(--accent)" },
  danger: { background: "rgba(248,113,113,0.12)", color: "var(--red)", border: "1px solid rgba(248,113,113,0.3)" },
  success: { background: "rgba(74,222,128,0.12)", color: "var(--green)", border: "1px solid rgba(74,222,128,0.3)" },
  ghost: { background: "transparent", color: "var(--text2)", border: "1px solid transparent" },
};

export function Button({ variant = "default", size = "md", style, disabled, children, ...props }: ButtonProps) {
  const sizeStyle: React.CSSProperties = size === "sm"
    ? { padding: "4px 10px", fontSize: 11, borderRadius: 6 }
    : { padding: "6px 14px", fontSize: 12, borderRadius: 8 };

  return (
    <button
      disabled={disabled}
      style={{
        fontFamily: "inherit",
        fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        transition: "all 0.15s",
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        whiteSpace: "nowrap",
        ...variantStyles[variant],
        ...sizeStyle,
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

export function Select({ label, style, children, ...props }: SelectProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {label && <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 500, whiteSpace: "nowrap" }}>{label}</span>}
      <select
        style={{
          background: "var(--bg3)",
          border: "1px solid var(--border2)",
          color: "var(--text)",
          borderRadius: 8,
          padding: "5px 10px",
          fontSize: 12,
          fontFamily: "inherit",
          fontWeight: 500,
          cursor: "pointer",
          outline: "none",
          ...style,
        }}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

// ─── Slider ───────────────────────────────────────────────────────────────────
interface SliderProps {
  label: string;
  min: number;
  max: number;
  value: number;
  onChange: (v: number) => void;
  showValue?: boolean;
  valueLabel?: string;
}

export function Slider({ label, min, max, value, onChange, showValue = true, valueLabel }: SliderProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 500, whiteSpace: "nowrap" }}>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ accentColor: "var(--accent)", width: 80, height: 3, cursor: "pointer" }}
      />
      {showValue && (
        <span style={{ fontSize: 11, color: "var(--text2)", fontFamily: "var(--font-geist-mono)", minWidth: 24, textAlign: "right" }}>
          {valueLabel ?? value}
        </span>
      )}
    </div>
  );
}

// ─── NumberInput ──────────────────────────────────────────────────────────────
interface NumberInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function NumberInput({ label, style, ...props }: NumberInputProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {label && <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 500 }}>{label}</span>}
      <input
        type="number"
        style={{
          background: "var(--bg3)",
          border: "1px solid var(--border2)",
          color: "var(--text)",
          borderRadius: 8,
          padding: "5px 10px",
          fontSize: 12,
          fontFamily: "var(--font-geist-mono)",
          width: 72,
          outline: "none",
          ...style,
        }}
        {...props}
      />
    </div>
  );
}

// ─── TextInput ────────────────────────────────────────────────────────────────
interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function TextInput({ label, style, ...props }: TextInputProps) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {label && <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 500 }}>{label}</span>}
      <input
        type="text"
        style={{
          background: "var(--bg3)",
          border: "1px solid var(--border2)",
          color: "var(--text)",
          borderRadius: 8,
          padding: "5px 10px",
          fontSize: 12,
          fontFamily: "inherit",
          width: 70,
          outline: "none",
          ...style,
        }}
        {...props}
      />
    </div>
  );
}

// ─── Divider ──────────────────────────────────────────────────────────────────
export function Divider() {
  return <div style={{ width: 1, height: 24, background: "var(--border)", flexShrink: 0 }} />;
}

// ─── Badge ────────────────────────────────────────────────────────────────────
interface BadgeProps { children: React.ReactNode; color?: string }

export function Badge({ children, color = "var(--accent)" }: BadgeProps) {
  return (
    <span style={{
      background: `color-mix(in srgb, ${color} 15%, transparent)`,
      color,
      border: `1px solid color-mix(in srgb, ${color} 35%, transparent)`,
      fontSize: 10,
      fontWeight: 600,
      padding: "2px 8px",
      borderRadius: 20,
      letterSpacing: "0.5px",
      whiteSpace: "nowrap",
    }}>
      {children}
    </span>
  );
}

// ─── StatCard ─────────────────────────────────────────────────────────────────
interface StatCardProps { label: string; value: string | number; accent?: boolean }

export function StatCard({ label, value, accent = false }: StatCardProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <div style={{ fontSize: 9.5, color: "var(--text3)", fontWeight: 600, letterSpacing: "0.6px" }}>{label}</div>
      <div style={{
        fontSize: 15,
        fontWeight: 700,
        color: accent ? "var(--accent3)" : "var(--text)",
        fontFamily: "var(--font-geist-mono)",
      }}>
        {value}
      </div>
    </div>
  );
}

// ─── ComplexityRow ────────────────────────────────────────────────────────────
export function ComplexityRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "6px 8px",
      background: "var(--bg3)",
      borderRadius: 6,
      marginBottom: 4,
    }}>
      <span style={{ fontSize: 11.5, color: "var(--text2)" }}>{label}</span>
      <span style={{ fontFamily: "var(--font-geist-mono)", color: "var(--accent3)", fontSize: 11, fontWeight: 600 }}>{value}</span>
    </div>
  );
}

// ─── InfoSection ──────────────────────────────────────────────────────────────
export function InfoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 9.5, color: "var(--text3)", fontWeight: 700, letterSpacing: "1px", marginBottom: 8 }}>{title}</div>
      {children}
    </div>
  );
}

// ─── EmptyState ───────────────────────────────────────────────────────────────
export function EmptyState({ icon, message }: { icon: string; message: string }) {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      color: "var(--text3)",
      height: "100%",
      fontSize: 13,
    }}>
      <span style={{ fontSize: 36 }}>{icon}</span>
      <span>{message}</span>
    </div>
  );
}

// ─── MessageBanner ────────────────────────────────────────────────────────────
interface MessageBannerProps { message: string; type?: "default" | "success" | "error" | "info" }

export function MessageBanner({ message, type = "default" }: MessageBannerProps) {
  const colors = {
    default: { bg: "var(--bg3)", color: "var(--text2)", border: "var(--border2)" },
    success: { bg: "rgba(74,222,128,0.08)", color: "var(--green)", border: "rgba(74,222,128,0.3)" },
    error: { bg: "rgba(248,113,113,0.08)", color: "var(--red)", border: "rgba(248,113,113,0.3)" },
    info: { bg: "rgba(108,99,255,0.08)", color: "var(--accent3)", border: "rgba(108,99,255,0.3)" },
  };
  const c = colors[type];
  return (
    <div style={{
      background: c.bg,
      color: c.color,
      border: `1px solid ${c.border}`,
      borderRadius: 10,
      padding: "8px 16px",
      fontSize: 12,
      textAlign: "center",
      fontWeight: 500,
      transition: "all 0.2s",
    }}>
      {message}
    </div>
  );
}
