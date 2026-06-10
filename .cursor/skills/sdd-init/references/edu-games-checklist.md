# Edu games checklist (for sdd-init extraction)

Verify these are addressed in constitution/PRD/ux-principles.

## Privacy (COPPA-aware)

- [ ] No PII children in MVP
- [ ] localStorage progress default
- [ ] No third-party trackers
- [ ] Parent gate if any data leaves device

## Age groups

- [ ] Target age group specified (3–5 / 6–8 / 9–12)
- [ ] UX differs by age (touch size, text amount, feedback tone)

## Accessibility

- [ ] Touch targets ≥ 44px
- [ ] WCAG AA
- [ ] No color-only state indication

## Pedagogy

- [ ] Positive-only feedback for young ages
- [ ] Session length appropriate
- [ ] Progressive difficulty planned

## Technical

- [ ] Standalone dev + storybook
- [ ] One game = one repo = npm package
- [ ] Game logic separated from UI (XState/pure functions)
- [ ] Russian UI, English code identifiers

## Storybook

- [ ] States per component defined in DoD
- [ ] Game flow scenarios as stories
