# Spec: Word paths — морфемы/слова на кратчайшем пути + locale (RU)

**ID:** 015-word-paths  
**PRD ref:** backlog 015; dump 008  
**Change:** [changes/008-word-paths](../../changes/008-word-paths/) (draft)  
**Зависит от:** `specs/013-cell-letters`, `specs/006-procedural-maze`  
**Дата:** 2026-06-13  
**Статус:** draft — для approval перед implement

## Overview

1. **Locale bundle (RU):** вынести curriculum, lexicon, keyboard в `src/lib/locale/` без смены поведения для `locale=ru`.
2. **embedSegmentsOnPath:** на кратчайшем пути от старта до финиша вшить **осмысленные последовательности** (с L1 — морфемы; позже — слова/фразы), совместимые с пулом букв уровня и INV-013.
3. Геймплей **не меняется** — только генерация `cellLabels`.

## User stories

### US-015a: Естественные последовательности на пути

**Как** ученик, **я хочу** чтобы буквы на маршруте к финишу складывались в привычные куски (корни, слоги, слова), **чтобы** легче запоминать что печатать.

### US-015b: Готовность к EN

**Как** разработчик, **я хочу** locale-agnostic pipeline, **чтобы** добавить английскую раскладку данными, не копируя генератор.

## Requirements

### Functional — locale (phase 1)

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-015a | `locale` не передан | любой вызов | default `'ru'`; поведение идентично текущему |
| REQ-015b | `getLocaleBundle('ru')` | curriculum | тот же порядок, что `CURRICULUM_ORDER` сегодня |
| REQ-015c | `getUnlockedLetters(level, locale)` | RU | результат = текущая реализация |
| REQ-015d | `GameProps.locale` | будущее | тип `LocaleId`; только `'ru'` в v1 |

### Functional — path segments (phase 2)

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-015e | `generateLevel` | успех | кратчайший путь содержит ≥1 сегмент из lexicon (если пул и длина пути позволяют) |
| REQ-015f | L1, пул `ОАЛВ␠` | pick segments | допустимы морфемы tier `morpheme` (ВОЛ, ЛОВ, ОВАЛ…) |
| REQ-015g | Сегмент на пути | соседние клетки пути | попарно разные буквы (часть INV-013) |
| REQ-015h | Сегменты + off-path | `labelMazeCells` | INV-013 на всей сетке; retry при конфликте |
| REQ-015i | Нет подходящего сегмента | fallback | уровень генерируется как сейчас (без forced path) `[ASSUMED: degrade graceful]` |
| REQ-015j | `retrySalt` / RETRY | тот же maze | path plan детерминирован от `levelSeed` |

### Non-functional

| ID | Given | When | Then |
|----|-------|------|------|
| NFR-015a | Существующие тесты | phase 1 | все green без изменения ассертов |
| NFR-015b | `generateLevel.test` | phase 2 | path cells spell expected segment prefix |
| NFR-015c | Lexicon | данные | без NLP runtime; статический массив в bundle |

### Invariants

| ID | Инвариант |
|----|-----------|
| INV-013 | Сохраняется на всех floor-клетках |
| INV-015 | Path letters — подмножество `getUnlockedLetters(level, locale)` |
| INV-016 | Соседние клетки на shortest path имеют разные буквы |

## Out of scope

- UI hint «следующее слово» (phase 3 dump 008)
- Pre-start overlay с целевым словом
- Изменение штрафов / жизней
- `en` bundle, per-locale progress keys (контракт в ADR, реализация с EN)
- Разметка off-path клеток «осмысленным» текстом

## Open questions

- [x] С L1 — морфемы по мере пула (dump 008)
- [x] Только генерация, геймплей без изменений
- [ ] Распределение сегментов по длинному пути: с начала vs равномерно `[ASSUMED: с начала, filler после]`

## REQ traceability

| Источник | Spec |
|----------|------|
| dump 008 | REQ-015a…j |
| PRD 015 | US-015a, US-015b |
