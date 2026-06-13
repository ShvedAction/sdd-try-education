# Change proposal: Viewport, камера, рост лабиринта, стрелка к финишу

**ID:** changes/006-viewport-camera/  
**Дата:** 2026-06-12  
**Статус:** implemented (2026-06-12)  
**Источник:** `docs/brain-dumps/006-viewport-camera.md`, dump 003 п.7  
**Затрагивает:** `specs/006-procedural-maze`, `specs/010-viewport-camera` (новый), `MazeView`, `generateLevel`, PRD US-010

## Why

После cell letters (013) поле читается лучше, но:

- Сетка **15×15 на всех уровнях** — нет роста сложности по площади.
- Клетки **сжимаются** в `max-width: 28rem` — всё влезает; нет ощущения «большого лабиринта».
- Когда финиш за краем экрана, игрок **не знает**, куда идти, без скролла всего поля.

**Цель:** крупные клетки (буквы прежнего размера), с L1 поле **больше viewport**, камера за игроком, **edge-стрелка** к финишу.

## Классификация

| Тип | Да |
|-----|-----|
| cosmetic | частично — стрелка, размер клеток |
| behavioral | **да** — размер сетки по level, camera pan |
| architectural | умеренно — `MazeViewport`, amend spec 006 |

## What changes

### ADDED

- **`getMazeGridSize(level)`** — нечётный размер сетки, растёт с уровнем
- **`MazeViewport`** — фиксированная высота/ширина viewport, `overflow: hidden`
- **Camera pan** — центрирование (или padding) на `position` игрока
- **`FinishEdgeIndicator`** — стрелка на границе viewport по направлению к `finishPosition`, когда финиш вне видимой области
- **CSS:** `--maze-cell-size` (px), буквы decoupled (`~22–24px`)

### MODIFIED

- **`generateLevel` / `generateMaze`** — `size: getMazeGridSize(level)` вместо константы 15
- **`MazeView`** — рендер в мировых координатах клеток; обёртка → `MazeViewport`
- **`GameScreenView`** — колонка лабиринта отдаёт фикс. viewport, не сжимает всю сетку
- **spec 006** — размер сетки зависит от level (delta)

### NOT doing

- Уменьшать число клеток на L1
- Масштабировать буквы пропорционально клетке
- Полноэкранный скролл страницы (только pan внутри viewport)

## Размер сетки (рекомендация)

Вынести в **`src/lib/maze/mazeLevelConfig.ts`** — чтобы менять без правки генератора:

```typescript
export const mazeLevelConfig = {
  gridSize: { base: 15, perLevel: 2, cap: 27 },
  cellSizePx: 52,
  // ...
} as const;

getMazeGridSize(level) // читает config
```

Defaults: L1=15, L2=17, … cap 27. `minPathLength` без изменений.

## Клетки и буквы

| Элемент | Размер |
|---------|--------|
| Клетка | `--maze-cell-size: 52px` `[ASSUMED]` (подстроить в implement) |
| Буква / glyph | `~1.25rem` фикс., как сейчас визуально |
| Viewport | ~`min(100%, 420px)` × `min(55vh, 360px)` `[ASSUMED]` |

L1: 15×52 ≈ **780px** мир > viewport → камера с первого уровня.

## Стрелка к финишу

- Вектор `finish - player` в grid space → угол.
- Если финиш **не** в видимом rect viewport → иконка-стрелка (chevron) на **краю** viewport, позиция = intersection ray с border.
- `aria-label`: «Финиш вверху справа» (по октанту).
- Скрыта, когда звезда видна.

## Impact

| Область | Риск |
|---------|------|
| INV-013 | Больше сетка — больше pool на ранних level; уже 5 символов L1, тесты seeds |
| Mobile | viewport + keyboard — проверить US-007 |
| Stories | Новые states camera + arrow |

## Approval

- [x] Рост сетки: **`mazeLevelConfig`** (base/perLevel/cap), defaults 15/2/27
- [x] Крупные клетки 52px + фикс. размер букв
- [x] Камера с L1 (поле не влезает целиком)
- [x] Edge-стрелка к финишу (только off-screen)
- [x] User approved proposal → spec 010 **approved** (2026-06-12)
