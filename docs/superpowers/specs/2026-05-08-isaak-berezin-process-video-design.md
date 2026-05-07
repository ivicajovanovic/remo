# Isaak Berezin Process Video Design

Date: 2026-05-08

> Workflow note: This document is a historical design artifact for the Isaak process video. For current repository workflow rules, follow `AGENTS.md`. Heavy formal specs are not the default for short Remotion video work unless explicitly requested.

## Purpose

Create a serious first Remotion production piece: a 12-15 second vertical video for Instagram and Twitter/X that positions Isaak Berezin as a designer and systems person who connects business, visuals, technology, production, and execution.

The video should not feel like an influencer clip, motivational founder ad, stock-footage agency reel, or generic premium SaaS promo. It should feel like a sharp editorial-brutalist working-process film.

## Core Message

The strategic message is:

```text
I don't sell design. I solve the chaos between business, visuals, technology, and execution.
```

The on-screen copy will be tightened for mobile pacing:

```text
Design is not decoration.

I build systems that sell, print, run, and scale.

Web. Print. Embroidery. Automation.
One brain.

Execution, not excuses.
Isaak Berezin
// world's mega emperor, allegedly
```

The final line is intentionally a subtle developer-facing meme footnote, not a main slogan.

## Format

- Aspect ratio: vertical `9:16`
- Resolution: `1080x1920`
- Duration: target `12-15s`
- FPS: `30`
- Audio: no voiceover
- Primary channels: Instagram Reels and Twitter/X feed
- Render target: MP4

## Creative Direction

The visual language is editorial brutalism with no accent color.

Use:

- Black, off-white, and gray only.
- Grotesk typography for main statements.
- Mono/technical typography for UI labels, coordinates, file names, code comments, and production metadata.
- Near-real interface fragments inspired by design, code, print, embroidery, and automation tools.
- Hard cuts, fast process evidence, and controlled typographic reveals.
- Slight texture, scanline, paper, grid, or production-mark details when they support the working-process tone.

Avoid:

- Stock lifestyle footage.
- Coffee, laptop lifestyle, slow-motion walking, or fake premium studio tropes.
- Motivational music.
- Generic "I help brands grow" language.
- Overly smooth gradient/SaaS motion design.
- Product logo copying or exact reproduction of Figma, VS Code, or other branded interfaces.
- Excessive effects that make text harder to read.

## Production Approach

Use **Coded Process Simulation**.

The project has no real assets yet. Instead of relying on stock footage, the first version will be built in Remotion with near-real process interfaces:

- design-canvas panels,
- code/editor panels,
- print production marks,
- embroidery/stitch grids,
- automation/workflow nodes,
- file labels and status overlays.

These should look authentic enough to communicate real work, but they should remain custom and non-infringing.

## Storyboard

### Scene 1: Hook

Time: `0-2s`

Visuals:

- Fast near-real design/process interface.
- UI canvas, selected object handles, mouse-like movement, maybe a print/sample flash.
- Dark background, off-white foreground.
- Immediate motion, no slow opening.

Text:

```text
Design is not decoration.
```

Intent:

Stop the scroll immediately and reject the idea that design is surface-level styling.

### Scene 2: Systems

Time: `2-6s`

Visuals:

- Screen-like layout with design, code, print, and workflow fragments.
- Interface panels shift, lock, and assemble.
- Metadata labels suggest production-ready systems.

Text:

```text
I build systems that sell, print, run, and scale.
```

Intent:

Connect design to business function, production, execution, and scale.

### Scene 3: Proof Cuts

Time: `6-10s`

Visuals:

- Three to four quick proof cuts:
  - web/UI layout,
  - print production file,
  - embroidery/stitch grid,
  - automation/workflow panel.
- Each cut should feel specific and technical, not decorative.

Text:

```text
Web. Print. Embroidery. Automation.
One brain.
```

Intent:

Show range without turning the video into a service list. The point is integration.

### Scene 4: Identity

Time: `10-15s`

Visuals:

- Calmer final frame.
- Process fragments stabilize into a clean identity card or locked production system.
- The ending should feel like a stamp, file label, or editorial colophon.

Text:

```text
Execution, not excuses.

Isaak Berezin
// world's mega emperor, allegedly
```

Intent:

Land the positioning clearly and leave the name memorable.

## Motion Direction

Use Remotion frame-based animation only:

- `useCurrentFrame()`
- `useVideoConfig()`
- `interpolate()`
- `spring()`
- `Sequence`
- `Series`

Do not use CSS transitions, CSS animations, or Tailwind animation classes.

Motion principles:

- Hard cuts are allowed and encouraged.
- Text must stay readable.
- UI fragments can move faster than main copy.
- Main statements should have decisive but restrained motion.
- Use small offsets, masks, wipes, snaps, and quick panel changes.
- Avoid chaotic constant movement.

## Audio Direction

No voiceover.

Use sound design rather than conventional motivational music:

- subtle industrial/studio hum,
- short cut impacts,
- digital noise,
- mechanical ticks,
- restrained low-frequency pulses,
- small interface blips if they do not feel game-like.

Audio should support cuts and tension without making the video feel like an action trailer.

## Architecture

The implementation should keep the video modular.

Recommended structure:

```text
src/
  compositions/
    IsaakProcessVideo.tsx
  scenes/
    HookScene.tsx
    SystemsScene.tsx
    ProofCutsScene.tsx
    IdentityScene.tsx
  components/
    BrutalistText.tsx
    ProcessPanel.tsx
    DesignCanvasPanel.tsx
    CodePanel.tsx
    PrintMarksPanel.tsx
    EmbroideryGridPanel.tsx
    AutomationPanel.tsx
  data/
    isaakProcessScript.ts
  utils/
    animation.ts
```

The existing demo composition can remain, but the new composition should be registered separately in `src/Root.tsx`, likely as `IsaakProcessVideo`.

## Data Model

Keep script and timing in a small data file so copy and timing can be adjusted without hunting through scene internals.

Example fields:

- composition id,
- width,
- height,
- fps,
- scene duration in frames,
- main copy,
- footnote copy,
- UI labels.

## Error Handling And Constraints

This is a local render project, so runtime error handling is mostly about render safety:

- All generated UI should use deterministic values.
- No remote assets should be required for the first version.
- Any procedural noise or random-looking detail must be seeded or static.
- Text must use fixed layout constraints so it cannot overflow at `1080x1920`.
- If audio assets are not yet available, the first implementation may use a silent or minimal placeholder pass, then add sound design later.

## Verification

Before considering the implementation complete:

- Run `npm run lint`.
- Run `npm run compositions` and confirm the new composition is listed.
- Render still frames from key moments, at minimum:
  - hook,
  - systems,
  - proof cuts,
  - identity.
- Render a draft MP4.
- Review mobile readability and final identity frame.

Suggested render checks:

```bash
npm run compositions
npx remotion still src/index.ts IsaakProcessVideo out/isaak-hook.png --frame=15
npx remotion still src/index.ts IsaakProcessVideo out/isaak-proof.png --frame=240
npx remotion render src/index.ts IsaakProcessVideo out/isaak-process-video.mp4 --crf=18
```

## Open Decisions

No blocking creative decisions remain for the first implementation.

Deferred decisions:

- Exact audio sound design assets.
- Whether to later replace any coded process fragments with real footage or photos.
- Whether to create secondary versions for other aspect ratios.

## Approval State

The user approved the storyboard direction on 2026-05-08 with the following locked choices:

- coded process simulation,
- near-real UI,
- editorial brutalism,
- no accent color,
- no voiceover,
- mono/technical + grotesk,
- English only,
- final meme footnote lowered to dev-comment form.
