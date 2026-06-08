import { useState, useEffect } from "react";
import { THEMES, FONT } from "./theme.js";
import { TOOLS } from "./tools/index.js";

// ════════════════════════════════════════════════════════════════
//  App — the shell. Mounts one tool at a time and owns global theme.
//
//  Keyboard (resolves CONTRACT §6 namespacing):
//    • Ctrl/Cmd + 1…9  → switch TOOL   (shell)
//    • T               → light / dark  (shell-owned; tools skip their own
//                                        T binding when given a `dark` prop)
//    • bare 1…9, arrows, Space, −/=, c/x/s → the ACTIVE TOOL handles these
// ════════════════════════════════════════════════════════════════

export default function App() {
  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(true);
  const th = dark ? THEMES.dark : THEMES.light;

  useEffect(() => { document.body.style.background = th.bg; }, [th]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "t" || e.key === "T") { setDark((d) => !d); return; }
      if (!(e.ctrlKey || e.metaKey)) return;
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= TOOLS.length) { e.preventDefault(); setActive(n - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const Active = TOOLS[active]?.Component;

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column",
      background: th.bg, color: th.textPrimary, fontFamily: FONT, transition: "background 0.3s ease" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, padding: "10px 28px",
        borderBottom: `1px solid ${th.divider}`, flexShrink: 0 }}>
        <span style={{ fontSize: 9, letterSpacing: "0.22em", color: th.eyebrow,
          textTransform: "uppercase", whiteSpace: "nowrap" }}>Introduction to Knot Theory</span>
        <div style={{ display: "flex", gap: 6 }}>
          {TOOLS.map((tool, i) => {
            const on = active === i;
            return (
              <button key={tool.id} onClick={() => setActive(i)} title={`Ctrl/⌘ + ${i + 1}`}
                style={{ background: on ? th.toggleBg : "transparent",
                  border: `1px solid ${on ? th.toggleBorder : th.btnBorder}`, borderRadius: 2,
                  color: on ? th.toggleText : th.btnText, padding: "4px 14px", cursor: "pointer",
                  fontSize: 11, fontFamily: "inherit", letterSpacing: "0.06em", transition: "all 0.2s" }}>
                {tool.label}
              </button>
            );
          })}
        </div>
        <div style={{ flex: 1 }} />
        <button onClick={() => setDark((d) => !d)}
          style={{ background: "transparent", border: `1px solid ${th.btnBorder}`, borderRadius: 2,
            color: th.btnText, padding: "4px 12px", cursor: "pointer", fontSize: 11, fontFamily: "inherit" }}>
          [T] {dark ? "light" : "dark"}
        </button>
        <span style={{ fontSize: 10, color: th.hint, letterSpacing: "0.12em" }}>ctrl/⌘ + number</span>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        {Active ? <Active dark={dark} /> : (
          <div style={{ padding: 28, color: th.descText }}>No tools registered — add one to src/tools/index.js</div>
        )}
      </div>
    </div>
  );
}
