---
name: sdd-edu-games
description: >-
  Domain rules for browser educational games for children: COPPA, child UX,
  Storybook-as-spec, XState game logic, age groups, accessibility. Use when
  designing or implementing kids learning games, alphabet/reading/writing
  activities, or reviewing edu game specs and code.
---

# SDD Edu Games — domain patterns

Apply when working on children's educational browser games in this project.

## Age groups

| Group | UX |
|-------|-----|
| 3–5 | Large touch, icons+audio, minimal text, short sessions, encouragement-only |
| 6–8 | Simple text instructions, moderate gamification |
| 9–12 | Harder tasks, more autonomy, less "childish" visuals |

Always confirm target age in PRD before UX decisions.

## Architecture

```
src/
├── machines/     # XState v5 — game logic, scoring, progression
├── components/   # thin React UI
├── hooks/        # bridge machines ↔ UI
├── types/        # GameProps, Progress, etc.
└── index.ts      # export Game + types for orchestrator
```

- **Pure functions** for scoring, mastery, item selection
- **No game rules in JSX** — only rendering and events
- One game = one repo = `@edu/game-[slug]` npm package

## Storybook-first

Inner dev loop: `npm run storybook` before `npm run dev`.

Each interactive component needs stories for:

- `Default`, `Loading`, `Success`, `Encouragement` (not Error for ages 3–5), `Disabled`

Game flows → scenario stories or `play()` functions.

**DoD:** feature incomplete without story coverage matching spec acceptance criteria.

## Child UX rules

- Touch targets ≥ 44×44px
- Body text ≥ 18px (3–5: larger)
- High contrast (WCAG AA)
- Positive feedback only for young ages — no red X, no "ошибка"
- No dark patterns: timers with pressure, hidden paywalls, streak punishment

## Privacy (COPPA-aware)

- No PII children in MVP
- Progress in localStorage: `@[scope]/[game]/progress`
- No third-party analytics in MVP
- Parent dashboard — optional, later

## Audio

- Web Speech API: best in Chrome/Edge; limited Safari
- Always provide visual fallback when audio unavailable
- Document browser support in spec for voice features

## Compound components

Reusable game mechanics as compound components:

```tsx
<GameShell>
  <GameShell.Header />
  <GameShell.PlayArea>{children}</GameShell.PlayArea>
  <GameShell.Feedback />
</GameShell>
```

## Package export (orchestrator-ready)

```typescript
export interface GameProps {
  locale?: string;
  difficulty?: 'easy' | 'normal' | 'hard';
  onProgress?: (progress: GameProgress) => void;
  onComplete?: (result: GameResult) => void;
}
```

Full host protocol: `[TBD]` — ADR when orchestrator repo exists.

## Similar projects (patterns)

- [wordcraft](https://github.com/ryantan/wordcraft) — XState + games/ folder
- BuzzySpell — child UX, Web Speech API
- wildreader — mastery tracking, age 3–4

## Spec checklist

When reviewing edu specs, verify:

- [ ] Age group stated
- [ ] Storybook states listed per component
- [ ] Feedback tone matches age
- [ ] No PII/auth in MVP unless explicit
- [ ] Standalone dev + storybook commands documented
