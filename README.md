# Remotion Video Workspace

This repository is configured as a local Remotion workspace for building, previewing, and rendering React-based videos.

Remotion is installed locally in this repo rather than globally. That is intentional: the project keeps its own exact package versions in `package-lock.json`, and all commands can be run through `npm run ...` or `npx` without depending on global machine state.

## Working Mode

Follow `AGENTS.md` for repository workflow rules.

This repo uses a balanced Remotion production workflow: lightweight brief, short scene/timing outline, fast renderable composition, still-frame checks, draft MP4, and visual iteration from actual output. Heavy subagent-driven development and long formal plans are not the default for short video work.

## What Is Installed

Core runtime and video tooling:

- `remotion@4.0.458`
- `@remotion/cli@4.0.458`
- `@remotion/tailwind-v4@4.0.458`
- React `19.2.3`
- React DOM `19.2.3`
- Tailwind CSS `4.0.0`

Development tooling:

- TypeScript `5.9.3`
- ESLint `9.19.0`
- `@remotion/eslint-config-flat@4.0.458`
- Prettier `3.8.1`
- React and web TypeScript types

Remotion browser runtime:

- Chrome Headless Shell was downloaded by Remotion into `node_modules/.remotion/...`.
- This is required for local composition discovery, still rendering, video rendering, and Studio render workflows.

Agent skills:

- The official Remotion skill was installed into `.agents/skills/remotion-best-practices`.
- The installed skill includes Remotion-specific rules for animation, assets, audio, captions, fonts, Lottie, 3D, sequencing, transitions, video handling, and related workflows.
- A `skills-lock.json` file was created by the skills installer.

Generated project files:

- `src/index.ts` registers the Remotion root.
- `src/Root.tsx` defines the `MyComp` composition.
- `src/Composition.tsx` contains a small starter animation.
- `src/index.css` imports Tailwind.
- `remotion.config.ts` configures Remotion and Tailwind integration.
- `package.json`, `package-lock.json`, `tsconfig.json`, `eslint.config.mjs`, `.prettierrc`, and `.gitignore` define the local project setup.

Reference documentation:

- `REMOTION_IZVESTAJ.md` contains the Serbian Remotion research report.

## What Was Done During Installation

1. The workspace was inspected first.

   At the start, the folder only contained `REMOTION_IZVESTAJ.md` and was not a Git repository. There was no existing Node, React, or Remotion project to preserve.

2. Node and npm availability was checked.

   The machine has:

   ```text
   Node.js v20.19.6
   npm 10.8.2
   ```

3. A fresh Remotion scaffold was generated from the official template.

   The command used for the reference scaffold was:

   ```bash
   npx create-video@latest --yes --blank --no-tailwind remotion-template
   ```

   The scaffold confirmed the current Remotion package version as `4.0.458`.

4. The project structure was added directly into this repo.

   Instead of keeping the temporary scaffold folder, the relevant Remotion project files were added to the root workspace and adapted for this project name.

5. Dependencies were installed locally.

   The local install created `node_modules` and `package-lock.json`:

   ```bash
   npm install
   ```

6. The official Remotion skills were installed locally for agents.

   The successful non-interactive command was:

   ```bash
   npx -y skills@latest add remotion-dev/skills -y
   ```

   This created `.agents/skills/remotion-best-practices`.

7. The Remotion browser runtime was installed.

   Remotion downloaded Chrome Headless Shell using:

   ```bash
   npx remotion browser ensure
   ```

8. Verification commands were run.

   The following checks were executed successfully:

   ```bash
   npm run lint
   npm run compositions
   npm run still:check
   npx remotion render src/index.ts MyComp out/video.mp4 --crf=18
   npx remotion versions
   ```

9. Remotion Studio was started.

   The Studio server was started with:

   ```bash
   npm run dev
   ```

   It was available at:

   ```text
   http://localhost:3000
   ```

## Problems Encountered And How They Were Resolved

### npm Network Access Was Initially Blocked

Some commands failed inside the restricted command sandbox with DNS errors such as:

```text
getaddrinfo EAI_AGAIN registry.npmjs.org
```

This happened while trying to fetch packages from npm. The fix was to rerun the required package download commands with approved network access.

Affected commands included:

- `npx create-video@latest ...`
- `npx remotion skills add`
- `npx -y skills@latest add remotion-dev/skills -y`

### Remotion Skills Needed A Non-Interactive Install

`npx remotion skills add` successfully found the official `remotion-dev/skills` repository, but it stopped at an interactive agent-selection prompt.

The resolved command was:

```bash
npx -y skills@latest add remotion-dev/skills -y
```

This installed the universal project skill under `.agents/skills/remotion-best-practices`.

### Chrome Headless Shell Needed To Be Downloaded

When Remotion first tried to inspect compositions, it needed a browser runtime and attempted to download Chrome Headless Shell from Remotion's CDN.

The sandboxed attempt failed due to network restrictions. The fix was:

```bash
npx remotion browser ensure
```

run with approved network access.

### Chromium Could Not Launch Inside The Command Sandbox

After Chrome Headless Shell was downloaded, Remotion still could not launch Chromium inside the restricted command sandbox. The error included:

```text
Failed to launch the browser process
sandbox_host_linux.cc
Operation not permitted
```

Remotion already passes Chromium flags such as `--no-sandbox`, so this was not a project configuration issue. It was caused by the surrounding command sandbox blocking the browser process.

The fix was to run Remotion browser-based verification commands outside the command sandbox with approval. After that, composition discovery, still rendering, and MP4 rendering worked.

### npm Audit Reports Low Severity Issues

`npm audit` reports two low severity vulnerabilities through the ESLint dependency chain:

```text
@eslint/plugin-kit <0.3.4
```

The suggested fix is:

```bash
npm audit fix --force
```

That would upgrade ESLint outside the version range from the official Remotion template, so it was not applied automatically. This is not blocking video work, but it should be revisited later when upgrading Remotion/tooling.

## Available Commands

Start Remotion Studio:

```bash
npm run dev
```

List available compositions:

```bash
npm run compositions
```

Render a test still frame:

```bash
npm run still:check
```

Render a test MP4:

```bash
npm run render:check
```

Render a custom output:

```bash
npm run render -- MyComp out/my-video.mp4
```

Render a custom still:

```bash
npm run still -- out/my-frame.png
```

Run linting and TypeScript checks:

```bash
npm run lint
```

Create a static Remotion bundle:

```bash
npm run build
```

Upgrade Remotion packages:

```bash
npm run upgrade
```

## Current Verification Status

The setup has been verified with:

- `npm run lint`
- `npm run compositions`
- `npm run still:check`
- `npx remotion render src/index.ts MyComp out/video.mp4 --crf=18`
- `npx remotion versions`

The rendered outputs exist at:

- `out/frame.png`
- `out/video.mp4`

`npx remotion versions` confirmed that all Remotion packages are aligned on version `4.0.458`.

## Is This Ready For Serious First Work?

Yes. The workspace is ready for the first serious Remotion work.

The local project can already:

- open Remotion Studio,
- list registered compositions,
- render still frames,
- render MP4 video,
- use Tailwind in Remotion compositions,
- run TypeScript and ESLint checks,
- use the installed Remotion best-practices skill rules.

The next practical step is to replace the starter `MyComp` animation in `src/Composition.tsx` with a real video concept, then split larger work into reusable scene components under `src/`.

For serious production work, the remaining decisions are creative and workflow-related rather than installation-related: video format, duration, visual direction, asset sources, audio/voiceover, captions, and whether rendering should stay local or later move to Docker, Lambda, or another cloud rendering path.

## Useful Links

- Remotion docs: https://www.remotion.dev/docs
- Remotion fundamentals: https://www.remotion.dev/docs/the-fundamentals
- Remotion rendering docs: https://www.remotion.dev/docs/render
- Remotion performance docs: https://www.remotion.dev/docs/performance
- Local Serbian report: [REMOTION_IZVESTAJ.md](./REMOTION_IZVESTAJ.md)
