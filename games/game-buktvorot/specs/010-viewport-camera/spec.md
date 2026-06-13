# Spec: Viewport camera — камера, крупные клетки, стрелка к финишу

**ID:** 010-viewport-camera  
**PRD ref:** US-010; backlog dump 003 п.7  
**Change:** [changes/006-viewport-camera](../../changes/006-viewport-camera/) (draft)  
**Зависит от:** `specs/006-procedural-maze`, `specs/013-cell-letters`  
**Дата:** 2026-06-12  
**Статус:** implemented (2026-06-12)

## Overview

Лабиринт **растёт с уровнем** (размер сетки). Клетки **крупные** (фиксированный px), буквы и `SpaceGlyph` — **прежнего** визуального размера. Область `MazeViewport` показывает **окно** на поле: камера **следует за игроком**. Когда финиш вне окна — **стрелка на границе viewport** указывает направление к звезде.

## User stories

### US-010: Камера и большое поле

**Как** ученик, **я хочу** видеть крупные клетки и двигаться по большому лабиринту, **чтобы** поле ощущалось просторным, а буквы оставались читаемыми.

### US-010b: Подсказка направления к финишу

**Как** ученик, **я хочу** видеть стрелку к финишу, когда звезда за краем экрана, **чтобы** не терять цель.

## Requirements

### Functional — размер сетки

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-010a | `level`, `mazeLevelConfig` | `getMazeGridSize(level)` | `min(base + (level-1)*perLevel, cap)`; нечётное; defaults: base=15, perLevel=2, cap=27 |
| REQ-010b | `generateLevel(level, …)` | maze step | `grid` имеет сторону `getMazeGridSize(level)` |
| REQ-010c | `level` увеличился | `NEXT_LEVEL` | Новая сетка ≥ предыдущей (монотонный рост до cap) |
| REQ-010d | L1 | generate 100 seeds | Успех; `minPathLength` как в 006 |

### Functional — клетки и типографика

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-010e | `MazeView` | Рендер | Клетка = `--maze-cell-size` px (константа CSS, не `1fr` на весь экран) |
| REQ-010f | Floor-клетка | Буква / `SpaceGlyph` | Размер символа **не** растёт пропорционально клетке; ≈ текущий UI (1.2–1.35rem) |
| REQ-010g | L1, desktop viewport | Полный лабиринт | **Не** влезает целиком в `MazeViewport` без pan (ширина или высота мира > viewport) |

### Functional — камера

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-010h | `playing`, позиция игрока | Каждый кадр / move | `MazeViewport` сдвигает мир так, чтобы игрок в **центре** (или padding 20% от края) |
| REQ-010i | `MazeViewport` | overflow | `hidden`; **нет** scrollbars у страницы из-за лабиринта |
| REQ-010j | Игрок у края мира | pan | Мир clamp — не показывать пустоту за границами grid |

### Functional — стрелка к финишу

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-010k | `finishPosition` вне видимого rect viewport | Рендер | `FinishEdgeIndicator` на **границе** viewport, направление к финишу |
| REQ-010l | Финиш виден в viewport | Рендер | Стрелка **скрыта** |
| REQ-010m | Стрелка | a11y | `aria-label` с октантом («финиш слева вверху» и т.п.) |
| REQ-010n | Стрелка | Визуал | Chevron/треугольник, прижат к внутреннему краю viewport; не перекрывает игрока `[ASSUMED]` |

### Non-functional

| ID | Given | When | Then |
|----|-------|------|------|
| NFR-010a | Pan на move | UX | Без рывков; `transition` ≤ 200ms `[ASSUMED]` |
| NFR-010b | `getMazeGridSize` + generateLevel | tests | Детерминизм сохранён |
| NFR-010c | INV-013 | L1 100 seeds | Как NFR-013a |

### Edge cases

| ID | Сценарий | Ожидание |
|----|----------|----------|
| EDGE-010a | Игрок на финише | Стрелка скрыта |
| EDGE-010b | Финиш ровно по диагонали | Стрелка в углу viewport `[ASSUMED]` |
| EDGE-010c | level 16+ | `getMazeGridSize` = cap 27 |
| EDGE-010d | Узкий mobile | Viewport уменьшается; камера работает |

## Data model

```typescript
/** Единый конфиг для плейтеста — менять defaults без правки spec */
export const mazeLevelConfig = {
  gridSize: { base: 15, perLevel: 2, cap: 27 },
  cellSizePx: 52,
  letterSizeRem: 1.25,
  viewport: { maxWidthRem: 28, maxHeightVh: 55 },
  camera: { playerCenterPaddingRatio: 0.2 },
} as const;

export function getMazeGridSize(level: number, config = mazeLevelConfig): number;

export interface CameraOffset {
  x: number;
  y: number;
}

export interface FinishIndicatorState {
  visible: boolean;
  /** px inside viewport */
  x: number;
  y: number;
  rotationDeg: number;
}
```

Pure: `computeCameraOffset(viewport, playerCell, gridSize, cellPx)`, `computeFinishIndicator(viewport, player, finish, camera)`.

## Components

| Component | Responsibility |
|-----------|----------------|
| `MazeViewport` | Clip + camera transform wrapper |
| `MazeView` | Grid at world size; letters decoupled |
| `FinishEdgeIndicator` | Edge arrow overlay (sibling inside viewport) |

## Constants `[ASSUMED — tune in implement]`

```css
--maze-cell-size: 52px;
--maze-letter-size: 1.25rem;
--maze-viewport-max-width:  min(100%, 28rem);
--maze-viewport-max-height: min(55vh, 22rem);
```

## Storybook

| Story | Смысл |
|-------|-------|
| `MazeViewport/Level1Overflow` | L1 не влезает, игрок в центре |
| `MazeViewport/FinishOffScreen` | Стрелка видна |
| `MazeViewport/FinishVisible` | Стрелки нет |
| `GameScreen/PlayingWithCamera` | Интеграция |

## Out of scope

- Мини-карта
- Zoom pinch
- Изменение `minPathLength` формулы
- Legacy queues / ControlMap

## Constants

Значения по умолчанию — в **`mazeLevelConfig`** (`src/lib/maze/mazeLevelConfig.ts`). Spec фиксирует семантику, числа меняются в конфиге для плейтеста.

| Ключ | Default | Смысл |
|------|---------|--------|
| `gridSize.base` | 15 | Сторона сетки L1 |
| `gridSize.perLevel` | 2 | Прирост за level |
| `gridSize.cap` | 27 | Максимум |
| `cellSizePx` | 52 | Клетка в px |
| `letterSizeRem` | 1.25 | Буква / glyph |

## Open questions

- [x] `[APPROVAL]` `mazeLevelConfig` для экспериментов с размером сетки
- [x] `[APPROVAL]` `cellSizePx: 52`, буквы decoupled
- [x] `[APPROVAL]` Стрелка только off-screen
- [ ] `[TBD]` Показывать ли расстояние до финиша (число шагов)

## REQ traceability

| PRD | Spec |
|-----|------|
| US-010 | REQ-010a…n |
| Epic 2 US-006 amend | REQ-010a…d |
