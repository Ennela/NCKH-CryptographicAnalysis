"use client";

import dynamic from "next/dynamic";
import { useTheme, type Theme } from "@/lib/theme";

/**
 * ECharts renders into a canvas that only exists in the browser, so the
 * component is loaded client-side only (avoids hydration mismatches).
 */
const EChart = dynamic(() => import("echarts-for-react"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded bg-inset" />,
});

export default EChart;

/**
 * Canvas colors cannot read CSS variables, so each theme has its own set.
 * Dark values are the original slate palette from the team mockup; light
 * values are darker variants that keep enough contrast on a white panel.
 */
const PALETTES = {
  dark: {
    axis: "#475569",
    label: "#94A3B8",
    legend: "#CBD5E1",
    grid: "#334155",
    tooltipBg: "#0F172A",
    tooltipText: "#E2E8F0",
    up: "#10B981",
    down: "#F43F5E",
    upSoft: "rgba(16,185,129,0.55)",
    downSoft: "rgba(244,63,94,0.55)",
    blue: "#3B82F6",
    blueArea: "rgba(59,130,246,0.08)",
    amber: "#F59E0B",
    purple: "#A78BFA",
    neutral: "#64748B",
  },
  light: {
    axis: "#94A3B8",
    label: "#475569",
    legend: "#334155",
    grid: "#E2E8F0",
    tooltipBg: "#FFFFFF",
    tooltipText: "#0F172A",
    up: "#059669",
    down: "#E11D48",
    upSoft: "rgba(5,150,105,0.5)",
    downSoft: "rgba(225,29,72,0.5)",
    blue: "#2563EB",
    blueArea: "rgba(37,99,235,0.08)",
    amber: "#D97706",
    purple: "#7C3AED",
    neutral: "#94A3B8",
  },
} as const;

export type ChartColors = (typeof PALETTES)[Theme];

/** Shared axis/tooltip styling plus series colors for one theme. */
export function chartTheme(theme: Theme) {
  const c = PALETTES[theme];
  return {
    colors: c as ChartColors,
    axisLine: { lineStyle: { color: c.axis } },
    axisLabel: { color: c.label, fontSize: 11 },
    splitLine: { lineStyle: { color: c.grid, type: "dashed" as const } },
    tooltip: {
      backgroundColor: c.tooltipBg,
      borderColor: c.axis,
      textStyle: { color: c.tooltipText, fontSize: 12 },
    },
  };
}

/** Chart styling for the current theme; charts re-render when it changes. */
export function useChartTheme() {
  return chartTheme(useTheme());
}
