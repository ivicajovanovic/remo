# Repository Working Rules

This repository is a Remotion video production workspace. Work in this repo should use a balanced professional workflow: enough structure to produce serious output, but not so much process that short videos become slow and uneconomical.

## Operating Principle

Optimize for professional visible output per hour.

Do not use heavyweight software-engineering ceremony for routine creative video work. Also do not rush blindly. The correct default is a middle path:

1. Clarify the minimum brief.
2. Make a short scene/timing outline.
3. Build a renderable composition.
4. Run basic verification.
5. Render stills and a draft MP4.
6. Iterate based on what is actually visible.

The first meaningful milestone for video work is a viewable draft, not a long plan.

## Planning Budget

For short Remotion videos, especially 10-30 second pieces:

- Spend only a few minutes on brief, storyboard, and technical approach.
- Avoid long formal specs unless the user explicitly asks for one.
- Avoid long implementation plans unless the project has multiple independent deliverables or production risk.
- Prefer a concise checklist over a full task plan.

A good lightweight plan should usually include:

- format and duration,
- target platform,
- scene list with timing,
- visual style,
- required assets,
- render/verification commands.

## Subagent Policy

Do not use subagent-driven development as the default workflow for Remotion video implementation.

Avoid:

- one subagent per small file,
- review subagents for every small task,
- separate spec review and code-quality review for every commit,
- many tiny commits that interrupt creative flow,
- token-heavy process when direct implementation is faster.

Use subagents only when they clearly reduce total time or improve quality:

- external research,
- asset sourcing,
- finding references,
- independent final review after a draft exists,
- debugging a specific hard blocker,
- parallel work on truly separate large areas.

If subagents are used, use a small number of them and define a concrete output.

## Implementation Workflow For Remotion

Default sequence:

1. Create or update the composition so it can render.
2. Keep scene and component files focused, but do not over-split prematurely.
3. Use frame-based Remotion animation.
4. Run `npm run lint`.
5. Run `npm run compositions`.
6. Render key still frames.
7. Render a draft MP4.
8. Improve layout, timing, typography, and motion from the rendered output.

Do not spend long periods polishing code before a first render exists.

## Quality Bar

Balanced does not mean sloppy.

Every serious video should still check:

- text readability at target format,
- safe margins,
- scene pacing,
- final identity/CTA readability,
- no clipped or overlapping text,
- no broken composition registration,
- successful still render,
- successful draft MP4 render.

## Remotion Rules

Follow `.agents/skills/remotion-best-practices/`.

Important rules:

- Use `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, `spring()`, `Sequence`, and `Series`.
- Do not use CSS transitions or CSS animations for rendered motion.
- Do not use Tailwind animation classes for rendered motion.
- Put local assets in `public/` and reference them with `staticFile()`.
- Prefer deterministic visuals and seeded/static procedural details.

## Git And Verification

Keep unrelated user changes untouched.

Commit useful milestones, not every tiny edit. A good commit is usually:

- composition registered,
- scene set implemented,
- render scripts added,
- draft render fixes completed,
- documentation updated.

Before claiming completion, run the relevant checks and mention what passed:

```bash
npm run lint
npm run compositions
```

For video deliverables, also render stills and a draft MP4.

Rendered outputs in `out/` are ignored and should normally not be committed.
