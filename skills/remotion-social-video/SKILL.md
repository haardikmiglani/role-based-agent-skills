---
name: "Remotion Programmatic Social Video"
slug: "remotion-social-video"
source_type: "official-vendor"
upstream_repo: "remotion-dev/skills"
install_cmd: "npx skills add remotion-dev/skills"
highlights: "Remotion's official React video skill—generates frame-accurate 9:16 Reels/Shorts, 16:9 launch teasers, animated captions, and product UI demos in code."
primary_role: "social-media-creator"
roles: ["social-media-creator", "marketing-executive", "product-marketer", "frontend-engineer", "product-designer"]
summary: "Build 9:16 Reels, Shorts, TikToks, and 16:9 SaaS launch videos in React with deterministic Remotion spring physics and captions."
use_cases:
  - "Turning a product changelog or feature demo into a 45-second 16:9 launch teaser and matching 9:16 vertical Reel/Short"
  - "Generating data-driven weekly social stats videos or customer milestone cards programmatically from JSON"
  - "Adding word-synced animated captions, crisp kinetic typography, and smooth UI zoom-ins without manual video editing"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["codebase", "json", "markdown"]
risk_level: "shell-exec"
creator:
  name: "Remotion"
  github: "remotion-dev"
  x: "remotion"
  source_url: "https://github.com/remotion-dev/skills"
tags: ["remotion", "video-marketing", "social-media", "reels", "motion-graphics"]
updated_at: "2026-12-12"
---

## Purpose

Replace hours of repetitive Premiere/CapCut timeline editing with version-controlled, data-driven video compositions built in React. Grounded in Remotion's official `remotion-dev/skills`, this skill teaches agents how to architect frame-accurate animations, clean multi-format compositions (`1080x1920` vertical + `1920x1080` widescreen), and crisp kinetic captions ready to render to `.mp4`.

## When to Use

- Shipping a product launch video, changelog walkthrough, or animated feature announcement for X, LinkedIn, YouTube Shorts, and Instagram Reels.
- Generating personalized outbound video teasers or customer recap clips dynamically from JSON props.
- Auditing an existing Remotion project for CSS transition bugs, audio desync, or slow render bottlenecks.

## Instructions

1. **Lock Format, FPS, and Beat Timing First**:
   - Define explicit composition dimensions (`1080x1920` for Reels/Shorts/TikTok, `1920x1080` for X/YouTube/LinkedIn) at `30` or `60` fps.
   - Script the storyboard in exact frame/second beats: `0.0s–2.5s` visual pattern-interrupt hook, `2.5s–18s` product proof/UI demo, `18s–28s` payoff + CTA.
2. **Enforce Deterministic Remotion Animation Rules**:
   - Drive **every** animation purely from `useCurrentFrame()` + `interpolate()` / `spring()`—**never** use CSS `transition`, CSS `@keyframes`, or `requestAnimationFrame` (they break headless frame rendering).
   - Use `<Sequence from={...} durationInFrames={...}>` or `<TransitionSeries>` so scenes stay modular and independently previewable.
   - Clamp interpolations (`extrapolateLeft: 'clamp'`, `extrapolateRight: 'clamp'`) and load fonts deterministically via `@remotion/google-fonts` or `delayRender()`.
3. **Engineer High-Retention Social Polish**:
   - Keep safe-zone margins (`top >= 180px`, `bottom >= 260px` on 9:16) so platform UI overlays never obscure subtitles or CTAs.
   - Use crisp word-level highlighted captions (`@remotion/captions`) and subtle spring easing (`damping: 18, stiffness: 180`) instead of jarring linear motion.
4. **Verify via Preview & Still Render**:
   - Render key checkpoint stills (`npx remotion still <CompId> out/hook.png --frame=45`) to inspect typography, contrast, and safe zones before running the full `npx remotion render` `.mp4` encode.

## Guardrails

- Never use Tailwind `animate-*` or CSS transitions inside Remotion frames—all motion must be pure functions of `frame`.
- Always verify licensed audio tracks or omit audio cleanly rather than linking broken external URLs.
- Keep default render previews fast (check stills first) before encoding high-bitrate 60fps master `.mp4` files.

## Example Prompt

```text
Use remotion-social-video to build a 30-second 9:16 vertical product launch video (1080x1920, 30fps) in ./video/src/LaunchReel.tsx showcasing our 3 new analytics features from ./docs/release-notes.md. Include a 2-second kinetic hook, UI zoom transitions, word-highlighted captions inside 9:16 safe zones, and render checkpoint stills at frames 30, 300, and 750.
```
