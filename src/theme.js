// ════════════════════════════════════════════════════════════════
//  theme.js — SINGLE SOURCE OF TRUTH for the whole suite.
//
//  Mirrors the THEMES object in KnotProjection.jsx (the design anchor),
//  so on integration KnotProjection can drop its local copy and just:
//      import { THEMES, FONT } from "../theme.js";
//
//  Light + dark. Knot hues keep their identity across both themes
//  (pedagogical cue) — lighter pastels on dark, darker/saturated on light.
//  Toggle with `T`. Dark is default (best on a projector).
//  Keep in sync with KNOT_SUITE_CONTRACT.md §2.
// ════════════════════════════════════════════════════════════════

export const FONT =
  "ui-monospace, 'JetBrains Mono', 'Cascadia Code', 'Fira Code', monospace";

export const THEMES = {
  dark: {
    bg: "#07070f", panelBorder: "#0d1a28", divider: "#0d1520", controlsBorder: "#09111c",
    textPrimary: "#cbd5e1", eyebrow: "#1e3a58", descText: "#3d5a7a",
    dash: "#0d1e30", hint: "#162840", hintStrong: "#172535",
    btnBorder: "#142030", btnText: "#2d4a6a",
    toggleBg: "#071828", toggleBorder: "#2563eb", toggleText: "#60a5fa",
    knot: ["#7dd3fc", "#f9a8d4", "#fbbf24", "#86efac"], // 0₁ sky · 3₁ rose · 4₁ amber · 5₁ green
  },
  light: {
    bg: "#f7f8fc", panelBorder: "#dde3ec", divider: "#e7ecf3", controlsBorder: "#e7ecf3",
    textPrimary: "#334155", eyebrow: "#94a3b8", descText: "#64748b",
    dash: "#cbd5e1", hint: "#b3bdcc", hintStrong: "#94a3b8",
    btnBorder: "#cbd5e1", btnText: "#94a3b8",
    toggleBg: "#e0ecff", toggleBorder: "#2563eb", toggleText: "#2563eb",
    knot: ["#0284c7", "#db2777", "#d97706", "#16a34a"], // same hues, darker for white bg
  },
};

// knot notation/id → index into the knot[] arrays above (matches KnotProjection's KNOTS order)
export const KNOT_INDEX = { "0_1": 0, "3_1": 1, "4_1": 2, "5_1": 3 };

export function knotColor(theme, id) {
  const i = KNOT_INDEX[id];
  return i == null ? theme.textPrimary : theme.knot[i];
}
