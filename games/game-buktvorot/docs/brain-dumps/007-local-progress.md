# Brain dump: localStorage — прогресс уровня

**Дата:** 2026-06-13  
**Контекст:** FR-006 backlog после spec 008, 010  
**Маршрут:** `changes/007-local-progress` → spec `014-local-progress`

## Замечания

- Игра standalone в браузере — при перезагрузке страницы всё сбрасывается на уровень 1.
- Constitution: **No PII**, localStorage для прогресса — ок.
- `GameProps.onProgress` уже есть для orchestrator; в standalone нужен **встроенный** persist.

## MVP (не персистить всю сессию)

| Сохранять | Не сохранять (v1) |
|-----------|-------------------|
| Максимальный достигнутый уровень | Позиция в лабиринте, `cellLabels`, lives mid-game |
| `sessionSeed` (опционально) | История stats / typedLog (008 backlog) |
| Версия схемы | PII, имя, аккаунт |

**Resume:** при возврате — **новый** лабиринт на сохранённом уровне (`generateLevel`), не frozen state.

## UX

- Первый визит: как сейчас (L1).
- После победы на L2: при следующем визите Старт → L3 или «продолжить с L3» `[ASSUMED: auto highest unlocked]`.
- Кнопка «Сбросить прогресс» — Could, в header или dev.

## Open

- Сохранять лучшую точность уровня из 008? → v2 / отдельный FR
- Один ключ vs prefix per game instance
