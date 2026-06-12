# UX Principles: Букворот

**Возраст:** 7–9 лет  
**Ввод:** физическая клавиатура (desktop/laptop)

## Layout

**Desktop (≥768px):** две колонки — слева лабиринт + статус, справа `KeyboardMap`.

**Узкий экран:** колонка (лабиринт → клавиатура); кнопки **Старт** / **Retry** в header.

1. **Верх:** заголовок, уровень, `CurriculumBadge`, жизни (♡)
2. **Лабиринт:** буква на каждой floor-клетке; `SpaceGlyph` для пробела; в `idle` — `LevelStartOverlay`
3. **Клавиатура:** схема ЙЦУКЕН; подсветка букв **соседних клеток**; spacebar при соседе с пробелом
4. **Уровень 1:** опциональный `BootcampOverlay` (skippable), шаг про пробел

## Визуал

- Чёткие стены vs пол (высокий контраст)
- Буквы крупные (≥ 24px в лабиринте)
- `SpaceGlyph` — mini-spacebar на клетке и в bootcamp
- `KeyboardMap`: соседние буквы подсвечены; ошибочная клавиша — красный flash

## Feedback

| Событие | UX |
|---------|-----|
| Верный шаг | Лёгкая анимация движения + «`А` — шаг» / «Пробел — шаг» |
| Неверная буква | Потухшее сердце + «`Я` — попробуй букву на соседней клетке» |
| Блок 1 с | Визуальный lock на клавиатуре |
| Победа | Звезда + «Отлично!» |

## Storybook states

| Component | States |
|-----------|--------|
| `MazeView` | CellLettersLevel1, CellLettersWithSpace, Playing |
| `KeyboardMap` | NeighborLetters, NeighborWithSpace, WrongKeyFlash, InputBlocked |
| `SpaceGlyph` | Default, Highlighted |
| `LivesIndicator` | Lives3, Lives2, Lives1, Lives0 |
| `BootcampOverlay` | SpaceStep |
| `GameScreen` | CellLettersPlaying, TwoColumnPlaying, LevelStartOverlay, LevelComplete |
| `LabelingPlayground` | Playground |
| `ControlMap` | Deprecated (legacy spec 001) |

## Anti-patterns

- Очереди направлений как основной UI (legacy)
- Мелкие буквы
- Таймер давления на весь уровень
- Наказание за «стену» — нет bump в spec 013
