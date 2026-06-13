# Spec: Local progress — сохранение уровня в localStorage

**ID:** 014-local-progress  
**PRD ref:** FR-006  
**Change:** [changes/007-local-progress](../../changes/007-local-progress/) (draft)  
**Зависит от:** `specs/002-finish`, `specs/008-session-stats` (stats не persist в v1)  
**Дата:** 2026-06-13  
**Статус:** approved — 2026-06-13

## Overview

Сохранять **прогресс по уровням** в `localStorage` без PII: максимальный разблокированный уровень и опционально `sessionSeed`. При повторном открытии игры игрок продолжает с сохранённого уровня (новая генерация лабиринта). Середина попытки (playing/lost) **не** восстанавливается.

## User stories

### US-014: Продолжить с сохранённого уровня

**Как** ученик, **я хочу** чтобы игра помнила мой уровень после закрытия вкладки, **чтобы** не начинать сначала каждый раз.

## Requirements

### Functional — persist

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-014a | Победа на уровне N (`won`) | вход в `won` | `highestUnlockedLevel = max(saved, N + 1)` сохраняется **сразу** |
| REQ-014b | Первый визит | `loadProgress()` | `null` → поведение как сейчас (L1) |
| REQ-014c | Есть сохранение | `GameProvider` mount | Context idle с `level = highestUnlockedLevel`, `sessionSeed` из save |
| REQ-014d | `START` после restore | Игра | `createLevelContext(highestUnlockedLevel, sessionSeed)` — **сразу L3** после победы на L2 |
| REQ-014e | Storage | Schema | `{ version: 1, highestUnlockedLevel, sessionSeed }`; без PII |
| REQ-014i | Любой экран | «Сбросить прогресс» | `clearProgress()` + machine `RESET_PROGRESS` → L1 idle |

### Functional — не в v1

| ID | Scope |
|----|--------|
| REQ-014f | Mid-game restore (position, maze) — **out** |
| REQ-014g | Per-level best stats (008) — **out** (v2) |

### Non-functional

| ID | Given | When | Then |
|----|-------|------|------|
| NFR-014a | `localStorage` недоступен | load/save | Fail silent; игра работает без persist |
| NFR-014b | Corrupt JSON | load | Fallback `null`; не crash |
| NFR-014c | Unit tests | vitest | mock `localStorage` (ADR-0004) |

### Invariants

| ID | Инвариант |
|----|-----------|
| INV-014 | `highestUnlockedLevel >= 1` |
| INV-015 | Save не содержит имён, email, внешних id |

## Out of scope

- Cloud sync, аккаунты
- Полный snapshot machine context
- Orchestrator protocol (callbacks `onProgress` остаются; storage — default для standalone)

## Open questions

- [ ] `[APPROVAL]` Save на `won` vs на `NEXT_LEVEL` (рекомендация: при `NEXT_LEVEL` + debounced on `won`)
- [ ] `[APPROVAL]` Кнопка сброса прогресса в v1 или v1.1
- [ ] `[ASSUMED]` `highestUnlockedLevel` = следующий уровень после последней победы
