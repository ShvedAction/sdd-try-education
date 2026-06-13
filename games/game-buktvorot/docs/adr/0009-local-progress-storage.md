# ADR-0009: Local progress in localStorage

**Статус:** accepted  
**Дата:** 2026-06-13  
**Связано:** FR-006, spec 014-local-progress

## Context

Игра standalone; при перезагрузке уровень сбрасывается. Constitution: progress в localStorage, без PII. Machine context слишком тяжёл для serialize (grid, cellLabels).

## Decision

1. Хранить **минимальную** схему `SavedProgress` в ключе `buktvorot:progress:v1`.
2. Persist **highestUnlockedLevel** + **sessionSeed** только.
3. Restore = новый `generateLevel` на сохранённом уровне, не replay machine snapshot.
4. Save на unlock (`NEXT_LEVEL` / победа); degrade silently if storage blocked.

## Alternatives considered

| Вариант | Отказ |
|---------|--------|
| Full machine persist | Сложно, brittle, большой JSON |
| sessionStorage only | Не переживает закрытие вкладки |
| IndexedDB | Overkill для 2 полей |

## Consequences

- + Returning players keep level
- − Не восстанавливается середина попытки
- + Orchestrator может по-прежнему использовать `onProgress` / external seed

## Compliance

- [x] No PII
- [x] Pure storage lib + thin Provider
