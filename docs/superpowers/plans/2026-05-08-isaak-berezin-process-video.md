# Isaak Berezin Process Video Implementation Plan

> Workflow note: This plan is a historical artifact from an overly heavy process. For current work in this repository, follow `AGENTS.md`: use a balanced render-first Remotion workflow. Do not treat this plan as the default operating model for short video projects.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 12-15 second vertical Remotion video called `IsaakProcessVideo` that presents Isaak Berezin through an editorial-brutalist coded process simulation.

**Architecture:** Add a new composition alongside the existing demo composition. Keep copy and timing in a data file, reusable motion helpers in a utility file, process UI fragments in focused components, and each timeline segment in its own scene component.

**Tech Stack:** Remotion `4.0.458`, React `19.2.3`, TypeScript, Tailwind utility classes already configured in the project, frame-based Remotion animation only.

---

## File Structure

Create:

- `src/data/isaakProcessScript.ts` - composition constants, scene timing, copy, and reusable UI labels.
- `src/utils/animation.ts` - small deterministic helpers for interpolation, entrance motion, and frame ranges.
- `src/components/BrutalistText.tsx` - reusable editorial text blocks.
- `src/components/ProcessPanel.tsx` - generic near-real interface shell.
- `src/components/DesignCanvasPanel.tsx` - design canvas/process fragment.
- `src/components/CodePanel.tsx` - code/editor/process fragment.
- `src/components/PrintMarksPanel.tsx` - print production fragment.
- `src/components/EmbroideryGridPanel.tsx` - stitch/embroidery fragment.
- `src/components/AutomationPanel.tsx` - automation/workflow fragment.
- `src/scenes/HookScene.tsx` - 0-2s hook scene.
- `src/scenes/SystemsScene.tsx` - 2-6s systems scene.
- `src/scenes/ProofCutsScene.tsx` - 6-10s proof cuts scene.
- `src/scenes/IdentityScene.tsx` - 10-15s final identity scene.
- `src/compositions/IsaakProcessVideo.tsx` - top-level timeline composition.

Modify:

- `src/Root.tsx` - register the new `IsaakProcessVideo` composition at `1080x1920`, `30fps`, `420` frames.
- `package.json` - add convenience scripts for the new composition render checks.

Do not modify:

- `src/Composition.tsx` unless a later task explicitly decides to remove the demo. The demo can remain.
- `README.md` or `REMOTION_IZVESTAJ.md`.
- `REMOTION_WORKFLOW_GUIDE.md`; it is currently uncommitted and unrelated to this implementation.

## Timing Model

Use `30fps` and `420` frames total, equal to `14s`.

- Scene 1 Hook: `0-60` frames, `2s`
- Scene 2 Systems: `60-180` frames, `4s`
- Scene 3 Proof Cuts: `180-300` frames, `4s`
- Scene 4 Identity: `300-420` frames, `4s`

This fits the requested 12-15 second range and gives the final frame enough time to read.

---

### Task 1: Add Script And Timing Data

**Files:**

- Create: `src/data/isaakProcessScript.ts`

- [ ] **Step 1: Create the data file**

Create `src/data/isaakProcessScript.ts` with this exact content:

```ts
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
```

- [ ] **Step 2: Verify TypeScript accepts the file**

Run:

```bash
npm run lint
```

Expected:

```text
eslint src && tsc
```

The command exits with code `0`.

- [ ] **Step 3: Commit**

```bash
git add src/data/isaakProcessScript.ts
git commit -m "feat: add Isaak process video script data"
```

---

### Task 2: Add Animation Helpers

**Files:**

- Create: `src/utils/animation.ts`

- [ ] **Step 1: Create the utility file**

Create `src/utils/animation.ts` with this exact content:

```ts
import { Easing, interpolate, spring } from "remotion";

export const editorialEase = Easing.bezier(0.16, 1, 0.3, 1);
export const hardEase = Easing.bezier(0.33, 1, 0.68, 1);

export const clampInterpolate = (
  frame: number,
  input: [number, number],
  output: [number, number],
  easing = editorialEase,
) => {
  return interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
};

export const frameOpacity = (frame: number, start: number, end: number) => {
  return clampInterpolate(frame, [start, end], [0, 1]);
};

export const snapProgress = (frame: number, start: number, end: number) => {
  return clampInterpolate(frame, [start, end], [0, 1], hardEase);
};

export const springIn = (frame: number, fps: number, delay = 0) => {
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {
      damping: 22,
      stiffness: 150,
      mass: 0.8,
    },
  });
};

export const isFrameBetween = (frame: number, start: number, end: number) => {
  return frame >= start && frame < end;
};
```

- [ ] **Step 2: Verify TypeScript accepts the helpers**

Run:

```bash
npm run lint
```

Expected: the command exits with code `0`.

- [ ] **Step 3: Commit**

```bash
git add src/utils/animation.ts
git commit -m "feat: add Remotion animation helpers"
```

---

### Task 3: Add Brutalist Text Component

**Files:**

- Create: `src/components/BrutalistText.tsx`

- [ ] **Step 1: Create the text component**

Create `src/components/BrutalistText.tsx` with this exact content:

```tsx
import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { clampInterpolate, springIn } from "../utils/animation";

type BrutalistTextProps = {
  children: ReactNode;
  size?: "hero" | "large" | "medium" | "small";
  tone?: "light" | "dark" | "muted";
  delay?: number;
  maxWidth?: number;
  align?: "left" | "center" | "right";
  style?: CSSProperties;
};

const sizeStyles: Record<NonNullable<BrutalistTextProps["size"]>, CSSProperties> = {
  hero: { fontSize: 126, lineHeight: 0.9, letterSpacing: 0 },
  large: { fontSize: 84, lineHeight: 0.96, letterSpacing: 0 },
  medium: { fontSize: 54, lineHeight: 1, letterSpacing: 0 },
  small: { fontSize: 28, lineHeight: 1.12, letterSpacing: 0 },
};

const toneStyles: Record<NonNullable<BrutalistTextProps["tone"]>, CSSProperties> = {
  light: { color: "#f1eee6" },
  dark: { color: "#080808" },
  muted: { color: "#8a8a8a" },
};

export const BrutalistText = ({
  children,
  size = "large",
  tone = "light",
  delay = 0,
  maxWidth = 920,
  align = "left",
  style,
}: BrutalistTextProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = springIn(frame, fps, delay);
  const opacity = clampInterpolate(frame, [delay, delay + 12], [0, 1]);
  const y = (1 - progress) * 42;

  return (
    <div
      style={{
        ...sizeStyles[size],
        ...toneStyles[tone],
        maxWidth,
        textAlign: align,
        fontFamily: "Arial Black, Helvetica, Arial, sans-serif",
        fontWeight: 900,
        textTransform: "uppercase",
        overflowWrap: "break-word",
        opacity,
        transform: `translateY(${y}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
```

- [ ] **Step 2: Verify the component compiles**

Run:

```bash
npm run lint
```

Expected: the command exits with code `0`.

- [ ] **Step 3: Commit**

```bash
git add src/components/BrutalistText.tsx
git commit -m "feat: add brutalist text component"
```

---

### Task 4: Add Generic Process Panel Component

**Files:**

- Create: `src/components/ProcessPanel.tsx`

- [ ] **Step 1: Create the panel shell**

Create `src/components/ProcessPanel.tsx` with this exact content:

```tsx
import type { CSSProperties, ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { clampInterpolate } from "../utils/animation";

type ProcessPanelProps = {
  title: string;
  label?: string;
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
};

export const ProcessPanel = ({
  title,
  label,
  children,
  delay = 0,
  style,
}: ProcessPanelProps) => {
  const frame = useCurrentFrame();
  const opacity = clampInterpolate(frame, [delay, delay + 10], [0, 1]);
  const x = clampInterpolate(frame, [delay, delay + 14], [28, 0]);
  const { colors } = isaakProcessVideo;

  return (
    <div
      style={{
        border: `2px solid ${colors.border}`,
        background: colors.panel,
        color: colors.offWhite,
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        opacity,
        transform: `translateX(${x}px)`,
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          height: 52,
          borderBottom: `2px solid ${colors.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 18px",
          fontSize: 18,
          textTransform: "uppercase",
          color: colors.muted,
        }}
      >
        <span>{title}</span>
        {label ? <span>{label}</span> : null}
      </div>
      <div style={{ padding: 18 }}>{children}</div>
    </div>
  );
};
```

- [ ] **Step 2: Verify the component compiles**

Run:

```bash
npm run lint
```

Expected: the command exits with code `0`.

- [ ] **Step 3: Commit**

```bash
git add src/components/ProcessPanel.tsx
git commit -m "feat: add process panel shell"
```

---

### Task 5: Add Process Fragment Components

**Files:**

- Create: `src/components/DesignCanvasPanel.tsx`
- Create: `src/components/CodePanel.tsx`
- Create: `src/components/PrintMarksPanel.tsx`
- Create: `src/components/EmbroideryGridPanel.tsx`
- Create: `src/components/AutomationPanel.tsx`

- [ ] **Step 1: Create `DesignCanvasPanel.tsx`**

Create `src/components/DesignCanvasPanel.tsx` with this exact content:

```tsx
import { useCurrentFrame } from "remotion";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { snapProgress } from "../utils/animation";
import { ProcessPanel } from "./ProcessPanel";

export const DesignCanvasPanel = ({ delay = 0 }: { delay?: number }) => {
  const frame = useCurrentFrame();
  const { colors } = isaakProcessVideo;
  const selection = snapProgress(frame, delay + 8, delay + 24);

  return (
    <ProcessPanel title="Design Canvas" label="layout-system.fig" delay={delay}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 180px", gap: 16 }}>
        <div
          style={{
            height: 260,
            border: `2px solid ${colors.border}`,
            background:
              "linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 42,
              top: 42,
              width: 260,
              height: 168,
              border: `3px solid ${colors.offWhite}`,
              transform: `scale(${0.94 + selection * 0.06})`,
              transformOrigin: "top left",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 74,
              top: 82,
              width: 164,
              height: 20,
              background: colors.offWhite,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 74,
              top: 124,
              width: 112,
              height: 12,
              background: colors.muted,
            }}
          />
        </div>
        <div style={{ fontSize: 18, lineHeight: 1.6, color: colors.muted }}>
          <div>FRAME_07</div>
          <div>X 0480</div>
          <div>Y 1120</div>
          <div>W 0640</div>
          <div>H 0880</div>
        </div>
      </div>
    </ProcessPanel>
  );
};
```

- [ ] **Step 2: Create `CodePanel.tsx`**

Create `src/components/CodePanel.tsx` with this exact content:

```tsx
import { useCurrentFrame } from "remotion";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { isFrameBetween } from "../utils/animation";
import { ProcessPanel } from "./ProcessPanel";

export const CodePanel = ({ delay = 0 }: { delay?: number }) => {
  const frame = useCurrentFrame();
  const { colors } = isaakProcessVideo;
  const cursor = isFrameBetween(frame % 28, 0, 14) ? colors.offWhite : "transparent";

  return (
    <ProcessPanel title="System Build" label="automation.ts" delay={delay}>
      <div style={{ fontSize: 22, lineHeight: 1.55, color: colors.offWhite }}>
        <div>const system = build(&#123;</div>
        <div style={{ color: colors.muted }}>&nbsp;&nbsp;web: sell,</div>
        <div style={{ color: colors.muted }}>&nbsp;&nbsp;print: run,</div>
        <div style={{ color: colors.muted }}>&nbsp;&nbsp;embroidery: produce,</div>
        <div style={{ color: colors.muted }}>&nbsp;&nbsp;workflow: scale,</div>
        <div>&#125;);<span style={{ color: cursor }}>_</span></div>
      </div>
    </ProcessPanel>
  );
};
```

- [ ] **Step 3: Create `PrintMarksPanel.tsx`**

Create `src/components/PrintMarksPanel.tsx` with this exact content:

```tsx
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { ProcessPanel } from "./ProcessPanel";

export const PrintMarksPanel = ({ delay = 0 }: { delay?: number }) => {
  const { colors } = isaakProcessVideo;

  return (
    <ProcessPanel title="Print File" label="preflight-ok.pdf" delay={delay}>
      <div
        style={{
          height: 250,
          background: colors.paper,
          color: colors.black,
          position: "relative",
          border: `2px solid ${colors.border}`,
        }}
      >
        <div style={{ position: "absolute", inset: 28, border: `2px solid ${colors.black}` }} />
        <div style={{ position: "absolute", left: 58, top: 62, fontSize: 42, fontWeight: 900 }}>
          PRINT RUN
        </div>
        <div style={{ position: "absolute", left: 58, bottom: 62, fontSize: 18, fontFamily: "monospace" }}>
          CROP / BLEED / REGISTRATION
        </div>
        <div style={{ position: "absolute", left: 12, top: 12, width: 42, height: 2, background: colors.black }} />
        <div style={{ position: "absolute", left: 12, top: 12, width: 2, height: 42, background: colors.black }} />
        <div style={{ position: "absolute", right: 12, bottom: 12, width: 42, height: 2, background: colors.black }} />
        <div style={{ position: "absolute", right: 12, bottom: 12, width: 2, height: 42, background: colors.black }} />
      </div>
    </ProcessPanel>
  );
};
```

- [ ] **Step 4: Create `EmbroideryGridPanel.tsx`**

Create `src/components/EmbroideryGridPanel.tsx` with this exact content:

```tsx
import { useCurrentFrame } from "remotion";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { snapProgress } from "../utils/animation";
import { ProcessPanel } from "./ProcessPanel";

export const EmbroideryGridPanel = ({ delay = 0 }: { delay?: number }) => {
  const frame = useCurrentFrame();
  const { colors } = isaakProcessVideo;
  const draw = snapProgress(frame, delay + 6, delay + 32);

  return (
    <ProcessPanel title="Stitch Map" label="stitch-map.dst" delay={delay}>
      <div
        style={{
          height: 250,
          border: `2px solid ${colors.border}`,
          background:
            "radial-gradient(circle, rgba(241,238,230,.55) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 76,
            top: 62,
            width: 260 * draw,
            height: 110,
            borderTop: `4px dashed ${colors.offWhite}`,
            borderRight: `4px dashed ${colors.offWhite}`,
          }}
        />
        <div style={{ position: "absolute", left: 76, bottom: 46, fontSize: 18, color: colors.muted }}>
          THREAD_DENSITY 0.42 / NEEDLE_PATH 18
        </div>
      </div>
    </ProcessPanel>
  );
};
```

- [ ] **Step 5: Create `AutomationPanel.tsx`**

Create `src/components/AutomationPanel.tsx` with this exact content:

```tsx
import { useCurrentFrame } from "remotion";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { snapProgress } from "../utils/animation";
import { ProcessPanel } from "./ProcessPanel";

const nodes = ["brief", "design", "production", "deploy", "report"];

export const AutomationPanel = ({ delay = 0 }: { delay?: number }) => {
  const frame = useCurrentFrame();
  const { colors } = isaakProcessVideo;
  const progress = snapProgress(frame, delay + 4, delay + 34);

  return (
    <ProcessPanel title="Workflow" label="runbook.active" delay={delay}>
      <div style={{ height: 250, position: "relative" }}>
        <div
          style={{
            position: "absolute",
            left: 44,
            right: 44,
            top: 118,
            height: 2,
            background: colors.border,
          }}
        />
        {nodes.map((node, index) => {
          const active = progress >= index / (nodes.length - 1);
          return (
            <div
              key={node}
              style={{
                position: "absolute",
                left: 28 + index * 126,
                top: 80,
                width: 98,
                height: 78,
                border: `2px solid ${active ? colors.offWhite : colors.border}`,
                background: active ? colors.offWhite : colors.panelSoft,
                color: active ? colors.black : colors.muted,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                textTransform: "uppercase",
              }}
            >
              {node}
            </div>
          );
        })}
      </div>
    </ProcessPanel>
  );
};
```

- [ ] **Step 6: Verify all fragment components compile**

Run:

```bash
npm run lint
```

Expected: the command exits with code `0`.

- [ ] **Step 7: Commit**

```bash
git add src/components/DesignCanvasPanel.tsx src/components/CodePanel.tsx src/components/PrintMarksPanel.tsx src/components/EmbroideryGridPanel.tsx src/components/AutomationPanel.tsx
git commit -m "feat: add coded process panels"
```

---

### Task 6: Add Scene Components

**Files:**

- Create: `src/scenes/HookScene.tsx`
- Create: `src/scenes/SystemsScene.tsx`
- Create: `src/scenes/ProofCutsScene.tsx`
- Create: `src/scenes/IdentityScene.tsx`

- [ ] **Step 1: Create `HookScene.tsx`**

Create `src/scenes/HookScene.tsx` with this exact content:

```tsx
import { AbsoluteFill, Sequence } from "remotion";
import { BrutalistText } from "../components/BrutalistText";
import { CodePanel } from "../components/CodePanel";
import { DesignCanvasPanel } from "../components/DesignCanvasPanel";
import { isaakProcessVideo } from "../data/isaakProcessScript";

export const HookScene = () => {
  const { colors, scenes } = isaakProcessVideo;

  return (
    <AbsoluteFill style={{ background: colors.black, padding: 64 }}>
      <Sequence durationInFrames={44}>
        <DesignCanvasPanel />
      </Sequence>
      <Sequence from={12} durationInFrames={40}>
        <div style={{ transform: "translateY(420px) scale(.78)", transformOrigin: "top left" }}>
          <CodePanel />
        </div>
      </Sequence>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 130 }}>
        <BrutalistText size="hero" delay={8}>
          {scenes.hook.headline}
        </BrutalistText>
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Create `SystemsScene.tsx`**

Create `src/scenes/SystemsScene.tsx` with this exact content:

```tsx
import { AbsoluteFill, Sequence } from "remotion";
import { AutomationPanel } from "../components/AutomationPanel";
import { BrutalistText } from "../components/BrutalistText";
import { DesignCanvasPanel } from "../components/DesignCanvasPanel";
import { PrintMarksPanel } from "../components/PrintMarksPanel";
import { isaakProcessVideo } from "../data/isaakProcessScript";

export const SystemsScene = () => {
  const { colors, scenes } = isaakProcessVideo;

  return (
    <AbsoluteFill style={{ background: colors.ink, padding: 58 }}>
      <Sequence durationInFrames={72}>
        <div style={{ transform: "scale(.82)", transformOrigin: "top left" }}>
          <DesignCanvasPanel />
        </div>
      </Sequence>
      <Sequence from={24} durationInFrames={76}>
        <div style={{ transform: "translateY(310px) scale(.82)", transformOrigin: "top left" }}>
          <PrintMarksPanel />
        </div>
      </Sequence>
      <Sequence from={52} durationInFrames={68}>
        <div style={{ transform: "translateY(620px) scale(.82)", transformOrigin: "top left" }}>
          <AutomationPanel />
        </div>
      </Sequence>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 130 }}>
        <BrutalistText size="large" delay={28}>
          {scenes.systems.headline}
        </BrutalistText>
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 3: Create `ProofCutsScene.tsx`**

Create `src/scenes/ProofCutsScene.tsx` with this exact content:

```tsx
import { AbsoluteFill, Sequence } from "remotion";
import { AutomationPanel } from "../components/AutomationPanel";
import { BrutalistText } from "../components/BrutalistText";
import { CodePanel } from "../components/CodePanel";
import { DesignCanvasPanel } from "../components/DesignCanvasPanel";
import { EmbroideryGridPanel } from "../components/EmbroideryGridPanel";
import { PrintMarksPanel } from "../components/PrintMarksPanel";
import { isaakProcessVideo } from "../data/isaakProcessScript";

export const ProofCutsScene = () => {
  const { colors, scenes } = isaakProcessVideo;

  return (
    <AbsoluteFill style={{ background: colors.black, padding: 54 }}>
      <Sequence durationInFrames={32}>
        <DesignCanvasPanel />
      </Sequence>
      <Sequence from={26} durationInFrames={32}>
        <PrintMarksPanel />
      </Sequence>
      <Sequence from={52} durationInFrames={32}>
        <EmbroideryGridPanel />
      </Sequence>
      <Sequence from={78} durationInFrames={42}>
        <AutomationPanel />
      </Sequence>
      <Sequence from={12} durationInFrames={80}>
        <div style={{ transform: "translateY(356px) scale(.74)", transformOrigin: "top left" }}>
          <CodePanel />
        </div>
      </Sequence>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 150 }}>
        <BrutalistText size="large" delay={12}>
          {scenes.proof.headline}
        </BrutalistText>
        <BrutalistText size="medium" tone="muted" delay={46} style={{ marginTop: 22 }}>
          {scenes.proof.subline}
        </BrutalistText>
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 4: Create `IdentityScene.tsx`**

Create `src/scenes/IdentityScene.tsx` with this exact content:

```tsx
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BrutalistText } from "../components/BrutalistText";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { clampInterpolate } from "../utils/animation";

export const IdentityScene = () => {
  const frame = useCurrentFrame();
  const { colors, scenes } = isaakProcessVideo;
  const line = clampInterpolate(frame, [22, 52], [0, 1]);

  return (
    <AbsoluteFill style={{ background: colors.paper, color: colors.black, padding: 64 }}>
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 64,
          right: 64,
          height: 2,
          background: colors.black,
          transform: `scaleX(${line})`,
          transformOrigin: "left center",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 102,
          left: 64,
          fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
          fontSize: 22,
          textTransform: "uppercase",
          color: "#555",
        }}
      >
        SYSTEM LOCKED / FINAL OUTPUT
      </div>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 280 }}>
        <BrutalistText size="hero" tone="dark" delay={8}>
          {scenes.identity.headline}
        </BrutalistText>
      </div>
      <div style={{ position: "absolute", left: 64, right: 64, bottom: 118 }}>
        <div
          style={{
            fontFamily: "Arial Black, Helvetica, Arial, sans-serif",
            fontSize: 46,
            fontWeight: 900,
            textTransform: "uppercase",
            letterSpacing: 0,
          }}
        >
          {scenes.identity.name}
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            fontSize: 22,
            color: "#555",
          }}
        >
          {scenes.identity.footnote}
        </div>
      </div>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 5: Verify all scenes compile**

Run:

```bash
npm run lint
```

Expected: the command exits with code `0`.

- [ ] **Step 6: Commit**

```bash
git add src/scenes/HookScene.tsx src/scenes/SystemsScene.tsx src/scenes/ProofCutsScene.tsx src/scenes/IdentityScene.tsx
git commit -m "feat: add Isaak process video scenes"
```

---

### Task 7: Add Composition And Register It

**Files:**

- Create: `src/compositions/IsaakProcessVideo.tsx`
- Modify: `src/Root.tsx`

- [ ] **Step 1: Create the top-level composition**

Create `src/compositions/IsaakProcessVideo.tsx` with this exact content:

```tsx
import { AbsoluteFill, Series } from "remotion";
import { isaakProcessVideo } from "../data/isaakProcessScript";
import { HookScene } from "../scenes/HookScene";
import { IdentityScene } from "../scenes/IdentityScene";
import { ProofCutsScene } from "../scenes/ProofCutsScene";
import { SystemsScene } from "../scenes/SystemsScene";

export const IsaakProcessVideo = () => {
  const { scenes } = isaakProcessVideo;

  return (
    <AbsoluteFill>
      <Series>
        <Series.Sequence durationInFrames={scenes.hook.duration}>
          <HookScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={scenes.systems.duration}>
          <SystemsScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={scenes.proof.duration}>
          <ProofCutsScene />
        </Series.Sequence>
        <Series.Sequence durationInFrames={scenes.identity.duration}>
          <IdentityScene />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Register the composition in `src/Root.tsx`**

Replace the full content of `src/Root.tsx` with:

```tsx
import "./index.css";
import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import { IsaakProcessVideo } from "./compositions/IsaakProcessVideo";
import { isaakProcessVideo } from "./data/isaakProcessScript";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MyComp"
        component={MyComposition}
        durationInFrames={150}
        fps={30}
        width={1280}
        height={720}
      />
      <Composition
        id={isaakProcessVideo.id}
        component={IsaakProcessVideo}
        durationInFrames={isaakProcessVideo.durationInFrames}
        fps={isaakProcessVideo.fps}
        width={isaakProcessVideo.width}
        height={isaakProcessVideo.height}
      />
    </>
  );
};
```

- [ ] **Step 3: Verify the composition is registered**

Run:

```bash
npm run compositions
```

Expected output includes:

```text
IsaakProcessVideo 30 1080x1920 420 (14.00 sec)
```

- [ ] **Step 4: Run type and lint checks**

Run:

```bash
npm run lint
```

Expected: the command exits with code `0`.

- [ ] **Step 5: Commit**

```bash
git add src/compositions/IsaakProcessVideo.tsx src/Root.tsx
git commit -m "feat: register Isaak process video composition"
```

---

### Task 8: Add Render Convenience Scripts

**Files:**

- Modify: `package.json`

- [ ] **Step 1: Update `package.json` scripts**

In `package.json`, add these scripts inside the existing `"scripts"` object:

```json
"isaak:still:hook": "remotion still src/index.ts IsaakProcessVideo out/isaak-hook.png --frame=15 --scale=0.5",
"isaak:still:systems": "remotion still src/index.ts IsaakProcessVideo out/isaak-systems.png --frame=120 --scale=0.5",
"isaak:still:proof": "remotion still src/index.ts IsaakProcessVideo out/isaak-proof.png --frame=240 --scale=0.5",
"isaak:still:identity": "remotion still src/index.ts IsaakProcessVideo out/isaak-identity.png --frame=360 --scale=0.5",
"isaak:render": "remotion render src/index.ts IsaakProcessVideo out/isaak-process-video.mp4 --crf=18"
```

The resulting `"scripts"` object should remain valid JSON with commas between all entries.

- [ ] **Step 2: Verify JSON and TypeScript**

Run:

```bash
npm run lint
```

Expected: the command exits with code `0`.

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "chore: add Isaak render scripts"
```

If `package-lock.json` is unchanged, run:

```bash
git add package.json
git commit -m "chore: add Isaak render scripts"
```

---

### Task 9: Render Still Frames And Fix Layout Issues

**Files:**

- Modify only files created in Tasks 1-8 if render checks reveal layout issues.

- [ ] **Step 1: Render hook still**

Run:

```bash
npm run isaak:still:hook
```

Expected:

```text
Rendered still frame to out/isaak-hook.png
```

Review expectation:

- The headline is readable.
- The UI fragment is visible but does not dominate the text.
- No text is clipped.

- [ ] **Step 2: Render systems still**

Run:

```bash
npm run isaak:still:systems
```

Expected:

```text
Rendered still frame to out/isaak-systems.png
```

Review expectation:

- The long headline fits inside the vertical frame.
- The process panels feel layered but not chaotic.

- [ ] **Step 3: Render proof still**

Run:

```bash
npm run isaak:still:proof
```

Expected:

```text
Rendered still frame to out/isaak-proof.png
```

Review expectation:

- `Web. Print. Embroidery. Automation.` is readable.
- `One brain.` is secondary but visible.
- The proof cuts show all four domains across the scene timing.

- [ ] **Step 4: Render identity still**

Run:

```bash
npm run isaak:still:identity
```

Expected:

```text
Rendered still frame to out/isaak-identity.png
```

Review expectation:

- `Execution, not excuses.` is the primary message.
- `Isaak Berezin` is clear.
- `// world's mega emperor, allegedly` reads as a small technical footnote.

- [ ] **Step 5: Fix any still-frame layout issues**

If a still fails the review expectations, adjust only the relevant scene or component. Use these specific fixes:

- If main text is clipped, reduce `size` from `"hero"` to `"large"` or reduce the component font size in `BrutalistText.tsx`.
- If panels dominate text, reduce scene panel scale from `.82` to `.74`.
- If identity footnote is too large, reduce its font size in `IdentityScene.tsx` from `22` to `18`.
- If the systems headline is too dense, set `maxWidth={860}` and `size="medium"` in `SystemsScene.tsx`.

After any fix, rerun the relevant still command and `npm run lint`.

- [ ] **Step 6: Commit still-frame layout fixes**

If files changed:

```bash
git add src
git commit -m "fix: refine Isaak process video still layouts"
```

If no files changed, do not create an empty commit.

---

### Task 10: Render Draft Video

**Files:**

- Modify only implementation files if the draft render reveals timing or readability issues.

- [ ] **Step 1: Render the draft MP4**

Run:

```bash
npm run isaak:render
```

Expected:

```text
out/isaak-process-video.mp4
```

The render exits with code `0`.

- [ ] **Step 2: Review the draft**

Review `out/isaak-process-video.mp4` for:

- first second starts immediately,
- no slow intro,
- no clipped text,
- no overly smooth influencer-style motion,
- proof cuts are understandable,
- final identity frame is on screen long enough.

- [ ] **Step 3: Fix timing issues if needed**

Use these exact adjustment rules:

- If the hook feels too slow, reduce `BrutalistText delay` in `HookScene.tsx` from `8` to `4`.
- If the systems line is unreadable, move its `delay` in `SystemsScene.tsx` from `28` to `18`.
- If proof cuts feel too fast, extend the proof scene to `135` frames and reduce identity to `105` frames in `isaakProcessScript.ts`.
- If the final frame is too short, keep identity at `120` frames and shorten proof by `15` frames instead.

After any timing change, run:

```bash
npm run lint
npm run compositions
npm run isaak:render
```

Expected: all commands exit with code `0`, and `npm run compositions` still shows a total duration between `12` and `15` seconds.

- [ ] **Step 4: Commit draft render fixes**

If files changed:

```bash
git add src
git commit -m "fix: refine Isaak process video timing"
```

If no files changed, do not create an empty commit.

---

### Task 11: Final Verification

**Files:**

- No planned file changes.

- [ ] **Step 1: Run lint**

Run:

```bash
npm run lint
```

Expected: exits with code `0`.

- [ ] **Step 2: Verify composition list**

Run:

```bash
npm run compositions
```

Expected output includes:

```text
IsaakProcessVideo 30 1080x1920
```

- [ ] **Step 3: Render final stills**

Run:

```bash
npm run isaak:still:hook
npm run isaak:still:systems
npm run isaak:still:proof
npm run isaak:still:identity
```

Expected files:

```text
out/isaak-hook.png
out/isaak-systems.png
out/isaak-proof.png
out/isaak-identity.png
```

- [ ] **Step 4: Render final MP4**

Run:

```bash
npm run isaak:render
```

Expected file:

```text
out/isaak-process-video.mp4
```

- [ ] **Step 5: Report completion**

Report:

- commands run,
- output files created,
- any known limitations,
- whether `REMOTION_WORKFLOW_GUIDE.md` remains uncommitted.

Do not claim the video is production-ready unless the render completed and the stills were reviewed.

---

## Spec Coverage Review

This plan covers:

- vertical `1080x1920`, `30fps`, `14s` composition,
- coded process simulation,
- near-real UI without external assets,
- editorial brutalist black/off-white/gray visual language,
- mono technical labels and grotesk-like main typography,
- four-scene storyboard,
- no voiceover,
- deterministic frame-based Remotion animation,
- still-frame checks,
- draft render,
- final render verification.

Deferred by design:

- Real audio sound design assets.
- Real footage or photography.
- Secondary aspect ratios.

No blocking spec requirement is left without an implementation task.
