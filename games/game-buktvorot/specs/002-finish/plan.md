# Plan: Finish — финиш, победа, следующий уровень

**Spec:** [spec.md](./spec.md)  
**Дата:** 2026-06-09  
**Статус:** approved

## Constitution check

- [x] Логика в `gameMachine` + `isAtFinish` (§2)
- [x] Storybook: `LevelCompletePanel`, `GameScreen`, `MazeView.AtFinish`
- [x] Standalone, без новых npm-зависимостей
- [x] Ободряющий тон победы
- [x] `onComplete` / `onProgress` для orchestrator
- [x] CSS Modules (ADR-0005) для нового UI

## Technical approach

Минимальное расширение spec 001: **после move** проверить финиш; если да — `won`, иначе остаться в `playing`.

### Поток move → win

```
KEY_PRESSED → resolveKeyPress.type === 'move'
  → newPosition = nextPosition(...)
  → shiftQueueWithRefill(...)
  → isAtFinish(newPosition, finishPosition)?
       yes → assign(win message, status won) → target won
       no  → assign(move feedback) → stay playing
```

`won` сейчас `type: 'final'` — заменить на интерактивное состояние с `NEXT_LEVEL`.

### NEXT_LEVEL

`createLevelContext(level, message)` — сброс позиции/очередей/жизней/cursors, **сохранить** `level` (уже инкрементированный), `grid`, `finishPosition`.

### Callbacks (React layer)

`GameProvider`:

- `onProgress({ level: context.level, lives })` — при изменении lives **и** level
- `onComplete({ completed: true, level })` — `useEffect` при первом входе в `won` (ref-guard от повторного вызова при re-render)

Клавиатура: только `playing` (уже так); `won` — игнор.

### UI

- **`LevelCompletePanel`** — звезда, message, lives, level, кнопка «Дальше»; показывается в `GameScreenView` при `status === 'won'`
- **Header** — `Уровень N` рядом с заголовком `[ASSUMED]` (закрывает spec TBD)
- **`MazeView.AtFinish`** — визуальная story, позиция = `CORE_LOOP_FINISH`

### Machine guards

| Guard | Условие |
|-------|---------|
| `isMoveToFinish` | `isMove` && `isAtFinish(newPos, finishPosition)` |
| `isMoveNotFinish` | `isMove` && !finish |

Порядок transitions: `isMoveToFinish` **перед** `isMoveNotFinish`.

## File changes

### New files

| Path | Purpose |
|------|---------|
| `src/lib/game/isAtFinish.ts` | `isAtFinish`, `shouldWinAfterMove` |
| `src/lib/game/isAtFinish.test.ts` | Unit tests |
| `src/lib/game/createLevelContext.ts` | Reset для NEXT_LEVEL / RETRY с level |
| `src/lib/game/messages.ts` | `WIN_MESSAGE`, `levelMessage(n)` |
| `src/components/LevelCompletePanel/LevelCompletePanel.tsx` | Панель победы |
| `src/components/LevelCompletePanel/LevelCompletePanel.module.css` | Стили |
| `src/components/LevelCompletePanel/LevelCompletePanel.stories.tsx` | Default, OneLifeLeft |
| `src/lib/maze/fixtures/coreLoopMaze.test.ts` | `[P]` BFS start→finish проходим |

### Modified files

| Path | Change |
|------|--------|
| `src/machines/gameMachine.ts` | `level`, `finishPosition`; guards; `won` + `NEXT_LEVEL`; split move |
| `src/machines/gameMachine.test.ts` | win transition, NEXT_LEVEL, level++ |
| `src/lib/game/createInitialContext.ts` | `level: 1`, `finishPosition`; делегирует в `createLevelContext` |
| `src/types.ts` | `level` в `GameContextValue` |
| `src/context/GameContext.tsx` | `level`, `sendNextLevel`, `onComplete`, fix `onProgress`; убрать `console.log` |
| `src/components/GameScreen/GameScreenView.tsx` | level в header, `LevelCompletePanel`, `onNextLevel` |
| `src/components/GameScreen/GameScreen.tsx` | wire `sendNextLevel` |
| `src/components/GameScreen/GameScreen.stories.tsx` | `LevelComplete`, `WonThenNext` |
| `src/components/MazeView/MazeView.stories.tsx` | `AtFinish` |
| `docs/sdd/architecture.md` | won flow, LevelCompletePanel |

### Reuse

| Path | Note |
|------|------|
| `CORE_LOOP_FINISH` | `finishPosition` в context |
| `createInitialContext` | START, RETRY (level: RETRY → сброс level=1 `[ASSUMED]`) |

**RETRY после lost:** сброс `level = 1` (как полный рестарт сессии). **NEXT_LEVEL:** `level + 1`.

## Data model

См. [data-model.md](./data-model.md)

## State machine (дополнение)

```
playing ──isMoveToFinish──► won
playing ──isMoveNotFinish──► playing
won ──NEXT_LEVEL──► playing (level++, reset maze state)
```

`won`: не `final`; `KEY_PRESSED` — пустой handler.

## Storybook mapping

| Spec | File | Implementation |
|------|------|----------------|
| `LevelCompletePanel` Default | `LevelCompletePanel.stories.tsx` | level=1, lives=3 |
| `OneLifeLeft` | same | lives=1 |
| `GameScreen.LevelComplete` | `GameScreen.stories.tsx` | `GameScreenView` status=won |
| `WonThenNext` | same | mock level=2 playing |
| `MazeView.AtFinish` | `MazeView.stories.tsx` | position=CORE_LOOP_FINISH |

## ADR triggers

| Решение | ADR? |
|---------|------|
| Win detection in machine | Нет |
| onComplete via useEffect | Нет — паттерн React bridge |
| Новые пакеты | Нет |

## Implementation order (для sdd-tasks)

1. `isAtFinish` + tests
2. `createLevelContext`, `messages`, extend `createInitialContext`
3. `gameMachine` won flow + tests
4. `GameContext` callbacks + `level`
5. `LevelCompletePanel` + stories
6. `GameScreenView` integration + stories
7. `MazeView.AtFinish`
8. `architecture.md` sync

## Validation

```bash
cd games/game-buktvorot
npm run typecheck && npm run lint && npm run test && npm run build
```

## Risks

| Risk | Mitigation |
|------|------------|
| Двойной `onComplete` | ref `completedLevelRef` в GameProvider |
| Дублирование move assign | shared `applyMove(context, event)` helper в machine file |
| Путь до финиша непроходим | BFS test в fixture |

## Handoff

Approved plan → **sdd-tasks** → implement
