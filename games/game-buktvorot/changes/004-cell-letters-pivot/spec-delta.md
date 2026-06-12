# Spec delta: PRD v2 + pivot cell letters (static full maze)

**Change:** changes/004-cell-letters-pivot  
**Целевой spec:** [`specs/013-cell-letters/spec.md`](../../specs/013-cell-letters/spec.md) — **approved**  
**Не вливать delta в 001/009 до implement**

## PRD — REMOVED / deprecated (v1)

| ID | Было |
|----|------|
| FR-001, FR-002 | Очереди, подсказки = головы |
| US-001 (v1) | Движение по головной букве направления |
| US-002 bump (v1) | Верная буква в стену |

## PRD — ADDED (v2)

### US-013: Движение по букве на соседней клетке

**Как** ученик, **я хочу** видеть буквы на всём лабиринте и нажимать букву **соседней** клетки, **чтобы** сделать один шаг.

**Acceptance criteria:**

- [ ] Given уровень сгенерирован, When смотрю на лабиринт, Then на **каждой** floor-клетке одна буква ∈ unlocked; стены без букв
- [ ] Given соседняя клетка с буквой `А`, When жму `А`, Then **один** шаг на эту клетку; разметка поля **не меняется**
- [ ] Given нажата буква, которой **нет** на соседних клетках, Then wrong key (−1 жизнь, блок 1 с)
- [ ] Given INV-013, Then у любой позиции игрока буквы соседей **попарно различны** → ход однозначен
- [ ] Given `KeyboardMap`, Then подсвечены буквы **текущих соседей** (не всего поля)

**Не в scope:** ввод цепочки букв всего маршрута за раз.

### FR-010 — Статическая разметка лабиринта

**Given** `maze`, `unlocked`, `labelSeed`,  
**When** `labelMazeCells`,  
**Then** ∀ floor-клетка `c` → ровно одна буква ∈ unlocked; стены без букв; выполнен INV-013.

### FR-011 — Пошаговый ход

**Given** playing, позиция `P`, сосед `N` с `label(N) === char`,  
**When** KEY_PRESSED `char`,  
**Then** позиция → `N` (один шаг).

### FR-012 — Совместная генерация уровня

**Given** `levelSeed`,  
**When** `generateLevel`,  
**Then** детерминированы `maze` + `cellLabels`; retry: label (tryL) → maze (tryM).

### FR-013 — Инвариант разметки INV-013

**Given** любая floor-клетка `v`,  
**Then** ∀ пара соседей `a, b` of `v`: `label(a) ≠ label(b)`.

## PRD — MODIFIED

| ID | Изменение |
|----|-----------|
| Цели MVP §1 | буквы на **всех** клетках поля; ход по соседней букве |
| FR-003 | v2: bump N/A |
| US-003 | wrong = буква не среди **соседей**, не «не голова очереди» |

## spec 013 — outline

| ID | Кратко |
|----|--------|
| REQ-013a | `labelMazeCells` — детерминизм, только unlocked |
| REQ-013b | буквы на всех floor-клетках; стены пустые |
| REQ-013c | INV-013 — соседи каждой вершины с разными буквами |
| REQ-013d | `generateLevel(levelSeed)` — maze + label + retry |
| REQ-013e | `hash(levelSeed, domain, try)` — сквозной seed |
| REQ-013f | `resolveKeyPress` — ровно один сосед с буквой или wrong |
| REQ-013g | `KeyboardMap` — highlight соседей игрока |
| REQ-013h | **Пробел** в `CURRICULUM_ORDER` после ОАЛВ; в пуле с level 1 навсегда; Space = KEY_PRESSED |
| REQ-013i | Пробел на клетке: `SpaceGlyph` — горизонтальная скруглённая плашка (mini-spacebar), нейтральный цвет; `aria-label="пробел"`; не пустая клетка |
| REQ-013j | `KeyboardMap`: при пробеле среди соседей — подсветка spacebar тем же акцентом, что `SpaceGlyph` |
| REQ-013k | Bootcamp L1: шаг при первом соседе с пробелом |

## Tests

- `labelMazeCells` — INV-013, только unlocked, детерминизм
- `generateLevel` — retry label, затем retry maze
- коридор: соседи с разными буквами → однозначный ход
- level 1, 4-way junction — разметка существует при pool=4
- `resolveKeyPress` — move / wrong

## spec 009 — AMENDED (при archive 004 / implement 013)

| Было | Стало |
|------|-------|
| Level 1: `{О, А, Л, В}` | Level 1: `{О, А, Л, В, пробел}` |
| `4 + (level-1)*2`, max 33 | `5 + (level-1)*2`, max **34** |
| `CURRICULUM_ORDER` 33 буквы | `О А Л В` + `␠` + `Ы Д … Ё` (34 символа) |

Пробел: полноценный символ слепой печати; на всех уровнях ∈ unlocked, если ∈ префиксе (с L1 всегда).

## Open questions

- [ ] `ControlMap` — удалить или deprecated story (решить в spec 013)
- [x] `maxDegree` gate L1 — **нет**, пул 5 символов
- [x] Дизамбигуация — INV-013 + retry label
- [x] Статическая разметка; пошаговый ход по соседу
