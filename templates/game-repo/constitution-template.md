# Constitution: @edu/game-[GAME_SLUG]

**Тип репозитория:** `game`  
**Пакет:** `@edu/game-[GAME_SLUG]`

Это game-repo. Наследует платформенные правила из meta-repo `cur_agnt` и добавляет специфику игры.

## Игра

- **Название:** [GAME_NAME_RU]
- **Slug:** `game-[GAME_SLUG]`
- **Возраст:** [AGE_GROUP]
- **Предмет:** [SUBJECT] — алфавит | чтение | письмо

## Standalone modes

```bash
npm run dev        # минимальный host-page
npm run storybook  # все UI states без orchestrator
npm run test
```

## Export contract

```typescript
// src/index.ts
export { Game } from './Game';
export type { GameProps, GameProgress } from './types';
```

Orchestrator protocol: `[TBD]` — см. ADR в `edu-orchestrator` (будущее).

## Storybook contract (обязательно)

- Каждый интерактивный компонент → stories
- States: default, loading, success, encouragement, disabled (где применимо)
- Game flows → scenario stories

## Non-goals (эта игра)

- [NON_GOAL_1]
- [NON_GOAL_2]
- [NON_GOAL_3]

См. также платформенную [constitution](../../templates/constitution-template.md).
