# ADR-0010: Locale bundles and path lexicon

**Статус:** accepted  
**Дата:** 2026-06-13  
**Связано:** spec 015, dump 008, ADR-0007 (curriculum), ADR-0008 (cell letters)

## Context

Игра изначально заточена под RU ЙЦУКЕН: `CURRICULUM_ORDER`, `ycukenLayout`, RU-only генерация. Плейтест запросил **осмысленные последовательности на кратчайшем пути** и в перспективе **английскую раскладку**. Хардкод русских слов в `generateLevel` блокирует EN.

## Decision

1. Ввести **`LocaleBundle`** — единый пакет данных на язык/раскладку:
   - `curriculumOrder`
   - `lexicon` (морфемы, слова, фразы для path embedding)
   - `mapKeyToChar` / keyboard layout reference

2. **`generateLevel(..., locale)`** берёт unlocked pool и lexicon из bundle, не из глобальных констант.

3. **Path embedding** — locale-agnostic код:
   - `shortestPathCells` → `pickPathLetterPlan(bundle)` → `embedSegmentsOnPath` → `labelMazeCells(fixed)`

4. **Progress localStorage** при добавлении EN — **per-locale keys** (`buktvorot:progress:v1:ru`). Текущий ключ без суффикса трактуется как RU до миграции.

## Consequences

- Phase 1: refactor без UX change; `curriculum/*` re-exports для совместимости.
- Lexicon растёт как **данные** в `locale/ru/lexicon.ts`, не логика.
- EN = новый bundle + curriculum order ADR (отдельно).
- Machine context пока без `pathLetterPlan`; hints — позже.

## Alternatives considered

| Alternative | Rejected because |
|-------------|------------------|
| `if (locale === 'ru')` в generateLevel | не масштабируется |
| Генерировать maze под слово (variant B dump) | слишком дорого, ломает seed model |
| Только lexicon без locale bundle | дублирование curriculum при EN |
