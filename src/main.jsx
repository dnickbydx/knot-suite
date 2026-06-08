import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { THEMES, FONT } from "./theme.js";

// Base page reset. App owns the live theme and updates body bg on toggle;
// we default to dark here so first paint matches.
const style = document.createElement("style");
style.textContent = `
  * { box-sizing: border-box; }
  html, body, #root { height: 100%; margin: 0; }
  body { background: ${THEMES.dark.bg}; font-family: ${FONT}; -webkit-font-smoothing: antialiased; }
`;
document.head.appendChild(style);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
