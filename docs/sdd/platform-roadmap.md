# Platform roadmap

**Дата:** 2026-06-09  
**Статус:** approved

## Фазы

### Фаза 0: SDD bootstrap (текущая) — `cur_agnt`

- [x] Skills: sdd-init, sdd-specify, sdd-plan, sdd-tasks, sdd-maintain, sdd-edu-games
- [x] Templates, rules, meta artifacts
- [ ] Brain dump → approved artifacts

### Фаза 1: Первая игра — `game-buktvorot` (отдельный repo) ✅ SDD init

| Порядок | Игра | Repo | Пакет | Предмет |
|---------|------|------|-------|---------|
| 1 | **Букворот** | `game-buktvorot` | `@edu/game-buktvorot` | Слепая печать, лабиринт, очереди букв |

**MVP scope:** 2D лабиринт (процедурный), 4 очереди букв, жизни, финиш-звезда, ЙЦУКЕН.

**Артефакты:** `games/game-buktvorot/` в cur_agnt → вынос в отдельный repo.

**Standalone:** `npm run dev`, `npm run storybook`, `npm run test`.

### Фаза 2: Алфавит — `game-alphabet`

| Порядок | Игра | Repo | Пакет | Предмет |
|---------|------|------|-------|---------|
| 2 | Алфавит | `game-alphabet` | `@edu/game-alphabet` | Буквы, звуки, узнавание |

### Фаза 3: Чтение — `game-reading`

| Порядок | Игра | Repo | Пакет | Предмет |
|---------|------|------|-------|---------|
| 2 | Чтение | `game-reading` | `@edu/game-reading` | Слоги, простые слова |

### Фаза 4: Письмо — `game-writing`

| Порядок | Игра | Repo | Пакет | Предмет |
|---------|------|------|-------|---------|
| 3 | Письмо | `game-writing` | `@edu/game-writing` | Написание букв/слов |

### Фаза 5: Orchestrator — `edu-orchestrator`

- pnpm workspaces
- Shell app (Vite или Next.js)
- ADR: game-host protocol
- Локальные `workspace:*` на `@edu/game-*`

**Статус:** `[TBD]` — начать когда 2+ игры в playable состоянии.

## Зависимости между фазами

```
Фаза 0 (cur_agnt) → Фаза 1 (game-buktvorot) → Фаза 2 (alphabet) → Фаза 5 (orchestrator)
                                              → Фаза 3 (reading) → Фаза 4 (writing) ↗
```

## Копирование SDD в game-repo

При создании нового game-repo:

1. Скопировать `.cursor/skills/` из `cur_agnt`
2. Запустить `sdd-init` с brain dump игры
3. Использовать `templates/game-repo/` для scaffold
