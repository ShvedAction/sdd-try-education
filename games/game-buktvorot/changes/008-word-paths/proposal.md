# Change proposal: Word paths + locale bundle (RU)

**ID:** changes/008-word-paths/  
**Дата:** 2026-06-13  
**Статус:** implemented  
**Источник:** `docs/brain-dumps/008-word-paths-and-locale.md`, PRD backlog 015  
**Затрагивает:** `specs/015-word-paths`, `generateLevel`, `src/lib/locale/`, ADR-0010

## Why

Плейтест: игрокам нравится идея, что маршрут складывается в **знакомые последовательности** (корни, суффиксы, слова). Viewport скрывает карту — осмысленная нить на кратчайшем пути помогает ориентироваться без смены геймплея. EN раскладка в планах — нужен **locale bundle**, не хардкод RU в генераторе.

## What changes

### ADDED

- `LocaleBundle` + `getLocaleBundle('ru')`
- RU lexicon (морфемы/слова по tier)
- `shortestPathCells` (BFS reconstruct)
- `pickPathSegments` + `embedSegmentsOnPath`
- `labelMazeCells` — опциональные **fixed** буквы на клетках пути
- ADR-0010 locale architecture

### UNCHANGED (явно)

- Геймплей: штрафы, overlay до старта, machine states
- INV-013 глобально
- UI hints «следующее слово» — **следующая фаза** (не этот change)

### NOT in v1 change

- `en` bundle + переключатель locale
- Per-locale localStorage (до EN; задокументировать контракт)
- Озвучка, NLP

## Approval

- [ ] Spec 015 + plan approved
- [ ] L1 morphemes OK (ВОЛ, ЛОВ, ОВАЛ…)
- [ ] Генерация-only, без геймплей-изменений
