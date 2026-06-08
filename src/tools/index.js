import ProjectionPlaceholder from "./ProjectionPlaceholder.jsx";
import FoxColoring from "./FoxColoring.jsx";
export const TOOLS = [
  { id: "projection", label: "Projection", notation: "3D ↔ diagram", Component: ProjectionPlaceholder },
  { id: "fox", label: "Fox coloring", notation: "mod-p", Component: FoxColoring },
];
