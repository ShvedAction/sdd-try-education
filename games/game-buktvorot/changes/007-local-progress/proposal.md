# Change proposal: Local progress (FR-006)

**ID:** changes/007-local-progress/  
**Дата:** 2026-06-13  
**Статус:** implemented  
**Источник:** `docs/brain-dumps/007-local-progress.md`, PRD FR-006  
**Затрагивает:** `specs/014-local-progress`, `GameProvider`, `docs/adr/0009-local-progress-storage.md`

## Why

Standalone игра теряет уровень при refresh. Constitution предполагает localStorage прогресс без PII.

## What changes

### ADDED

- `SavedProgress` + `progressStorage` lib
- Hydrate on load, save on level unlock
- ADR-0009 storage schema

### NOT in v1

- Mid-game snapshot
- Stats history (008)
- Cloud

## Approval

- [ ] Spec 014 + plan approved
- [ ] `highestUnlockedLevel` semantics OK
- [ ] Reset button: v1 / defer
