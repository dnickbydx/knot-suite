import { THEMES, knotColor } from "../theme.js";

export default function ProjectionPlaceholder({ dark = true }) {
  const th = dark ? THEMES.dark : THEMES.light;
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", gap: 16, padding: 28 }}>
      <div style={{ letterSpacing: "0.2em", fontSize: 9, textTransform: "uppercase", color: th.eyebrow }}>
        Tool slot — Projection
      </div>
      <div style={{ fontWeight: 700, fontSize: 28, letterSpacing: "-0.02em", color: knotColor(th, "3_1") }}>
        Drop KnotProjection.jsx here
      </div>
      <div style={{ maxWidth: 460, textAlign: "center", color: th.descText, fontSize: 13, lineHeight: 1.6 }}>
        Shell, theme, routing, and deploy pipeline all work. Swap this for the real Projection tool,
        then add the next tools to <code style={{ color: th.toggleText }}>src/tools/index.js</code>.
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
        {th.knot.map((c, i) => (
          <div key={i} style={{ width: 22, height: 22, borderRadius: 3, background: c,
            border: `1px solid ${th.panelBorder}` }} />
        ))}
      </div>
    </div>
  );
}
