export function randomArray(size: number, min = 10, max = 99): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * (max - min + 1)) + min);
}

export function sortedArray(size: number, min = 5, max = 99): number[] {
  return randomArray(size, min, max).sort((a, b) => a - b);
}

export function clamp(val: number, min: number, max: number): number {
  return Math.min(Math.max(val, min), max);
}

export function speedToDelay(speed: number): number {
  // speed 1-10 → delay 600ms-10ms
  return Math.max(10, 620 - speed * 60);
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 9);
}

export function getBarColor(state: string): string {
  switch (state) {
    case "comparing": return "var(--yellow)";
    case "swapping": return "var(--red)";
    case "sorted": return "var(--green)";
    case "current": return "var(--orange)";
    case "pivot": return "var(--pink)";
    default: return "var(--accent)";
  }
}

export function getBarGradient(state: string): string {
  switch (state) {
    case "comparing": return "linear-gradient(to top, #f59e0b, #fde68a)";
    case "swapping": return "linear-gradient(to top, #ef4444, #fca5a5)";
    case "sorted": return "linear-gradient(to top, #22c55e, #86efac)";
    case "current": return "linear-gradient(to top, #f97316, #fdba74)";
    case "pivot": return "linear-gradient(to top, #ec4899, #f9a8d4)";
    default: return "linear-gradient(to top, #6c63ff, #b8b3ff)";
  }
}
