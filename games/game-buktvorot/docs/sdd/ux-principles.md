# UX Principles: Букворот

**Возраст:** 7–9 лет  
**Ввод:** физическая клавиатура (desktop/laptop)

## Layout

**Desktop (≥768px):** две колонки — слева лабиринт + статус, справа `ControlMap` + `KeyboardMap`.

**Узкий экран:** колонка (лабиринт → управление); кнопки **Старт** / **Retry** в header.

1. **Верх:** заголовок, уровень, кнопка действия, жизни (♡)
2. **Лабиринт:** персонаж + `DirectionHints`; в `idle` — `LevelStartOverlay`
3. **Панель управления:** крест очередей + схема ЙЦУКЕН с цветами направлений
4. **Уровень 1:** опциональный `BootcampOverlay` (skippable)

## Визуал

- Чёткие стены vs пол (высокий контраст)
- Буквы крупные (≥ 24px в лабиринте, ≥ 20px в очередях)
- Цвета направлений (CSS vars): up синий, down зелёный, left оранжевый, right фиолетовый
- `KeyboardMap`: головные буквы подсвечены; ошибочная клавиша — красный flash

## Feedback

| Событие | UX |
|---------|-----|
| Верный шаг | Лёгкая анимация движения + сообщение «`А` → вправо» |
| Стена | Короткий bump + «`Ф` — стена вверх» |
| Неверная буква | Потухшее сердце + «`Я` — попробуй букву с карты» |
| Блок 1 с | Визуальный lock на карте управления |
| Победа | Звезда + «Отлично!» |

## Storybook states

| Component | States |
|-----------|--------|
| `MazeView` | Playing, BumpUp, BumpDown, BumpLeft, BumpRight |
| `ControlMap` | Default, HeadHighlighted, InputBlocked |
| `DirectionHints` | HintsVisible (через MazeView) |
| `LivesIndicator` | Lives3, Lives2, Lives1, Lives0 |
| `KeyboardMap` | Default, HeadsHighlighted, WrongKeyFlash, InputBlocked |
| `BootcampOverlay` | Step1 |
| `GameScreen` | TwoColumnPlaying, LevelStartOverlay, NarrowViewport, LevelComplete |

## Anti-patterns

- Наказание за стену (жизни)
- Мелкие буквы
- Таймер давления на весь уровень
