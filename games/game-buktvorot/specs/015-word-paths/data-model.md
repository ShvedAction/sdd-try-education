# Data model: 015-word-paths

## Locale

```typescript
export type LocaleId = 'ru'; // + 'en' later

export interface LocaleBundle {
  id: LocaleId;
  curriculumOrder: readonly string[];
  lexicon: readonly LexiconEntry[];
  mapKeyToChar: (code: string) => string | null;
  // keyboard layout ref — reuse existing ycuken types
}
```

## Vocabulary

```typescript
export type WordTier = 'morpheme' | 'word' | 'phrase';

export interface LexiconEntry {
  text: string;           // «ВОЛ», «ВОДА»; phrase = «МОЯ РЕКА» с пробелами
  tier: WordTier;
  minLevel: number;       // все символы ∈ pool(level)
  tags?: string[];        // optional: 'root', 'suffix'
}

export interface PathSegment {
  text: string;
  tier: WordTier;
  startIndex: number;     // индекс на shortest path (0 = start cell)
}
```

## Path embedding

```typescript
export interface PathLetterPlan {
  /** Одна буква/пробел на клетку shortest path (включая start). */
  letters: readonly string[];
  segments: readonly PathSegment[];
}

export interface FixedPathLabels {
  /** cellKey → char, только клетки shortest path */
  byCellKey: ReadonlyMap<string, string>;
}
```

## generateLevel (extended)

```typescript
export interface GeneratedLevel extends GeneratedMaze {
  cellLabels: ReadonlyMap<string, string>;
  pathLetterPlan?: PathLetterPlan;  // для тестов / future UI hints
}
```

## labelMazeCells (extended signature)

```typescript
labelMazeCells(
  grid: MazeGrid,
  unlocked: readonly string[],
  labelSeed: number,
  fixedLabels?: ReadonlyMap<string, string>,
): ReadonlyMap<string, string>;
```

`fixedLabels` предзаполняют map до greedy-прохода; клетки из fixed не перезаписываются.

## shortestPathCells (new)

```typescript
shortestPathCells(
  grid: MazeGrid,
  start: Position,
  finish: Position,
): Position[] | null;
// length === shortestPathLength + 1
```

## pickPathSegments

```typescript
pickPathLetterPlan(
  pathCells: readonly Position[],
  level: number,
  bundle: LocaleBundle,
  rng: () => number,
): PathLetterPlan | null;
```

Возвращает `null` → `generateLevel` fallback без forced path.

## Validation

`isSegmentCompatibleWithPool(text, unlocked): boolean`  
`isPathLetterSequenceValid(letters): boolean` — соседние символы на пути ≠ друг друга (пробел ≠ пробел подряд OK как разделитель; две одинаковые буквы подряд — invalid).

## RU lexicon (starter, не исчерпывающий)

| text | tier | minLevel |
|------|------|----------|
| ВОЛ | morpheme | 1 |
| ЛОВ | morpheme | 1 |
| ВАЛ | morpheme | 1 |
| ОВАЛ | word | 1 |
| ВОД | morpheme | 2 |
| ВОДА | word | 2 |
| ДОЛ | word | 2 |
| ЖАР | word | 3 |
| ПАР | word | 4 |
| ПАРК | word | 5 |
| … | | |

Полный список — `src/lib/locale/ru/lexicon.ts`.

## Storage (контракт, не phase 1–2)

```
buktvorot:progress:v1:ru
buktvorot:progress:v1:en   // при добавлении EN
```

Текущий ключ `buktvorot:progress:v1` → alias/migrate to `:ru` в change 016.
