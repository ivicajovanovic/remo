export const isaakProcessVideo = {
  id: "IsaakProcessVideo",
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: 420,
  colors: {
    black: "#080808",
    ink: "#101010",
    panel: "#141414",
    panelSoft: "#1d1d1d",
    border: "#3a3a3a",
    muted: "#8a8a8a",
    offWhite: "#f1eee6",
    paper: "#e8e2d5",
  },
  scenes: {
    hook: {
      from: 0,
      duration: 60,
      headline: "Design is not decoration.",
    },
    systems: {
      from: 60,
      duration: 120,
      headline: "I build systems that sell, print, run, and scale.",
    },
    proof: {
      from: 180,
      duration: 120,
      headline: "Web. Print. Embroidery. Automation.",
      subline: "One brain.",
    },
    identity: {
      from: 300,
      duration: 120,
      headline: "Execution, not excuses.",
      name: "Isaak Berezin",
      footnote: "// world's mega emperor, allegedly",
    },
  },
  ui: {
    files: ["landing-system.fig", "brand-grid.tsx", "print-run.pdf", "stitch-map.dst"],
    statuses: ["WEB_UI_READY", "PRINT_FILE_APPROVED", "AUTOMATION_FLOW_ACTIVE", "STITCH_MAP_042"],
    coordinates: ["X 0480", "Y 1120", "W 0640", "H 0880"],
  },
} as const;

export type IsaakProcessVideoConfig = typeof isaakProcessVideo;
