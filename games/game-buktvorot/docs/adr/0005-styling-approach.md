# ADR-0005: CSS Modules для компонентных стилей

**Дата:** 2026-06-09  
**Статус:** accepted

## Контекст

После плейтеста core loop: длинные template-строки Tailwind в JSX ухудшают читаемость. Constitution допускает Tailwind; нужен компромисс.

## Решение

- **CSS Modules** (`*.module.css`) для layout и вариантов компонентов: `MazeView`, `ControlMap`, `DirectionHints`
- Семантические имена классов: `.queueHead`, `.hintBadge`, `.playerBumpUp`
- Tailwind остаётся в проекте: глобальные токены в `tailwind.config.js`, точечно `@apply` в modules
- Утилиты в JSX — только для одноразовых layout-обёрток (`flex`, `gap-4`), не для вариантов состояния

## Не выбираем

- **cva** — лишняя зависимость на MVP
- **Только cn()+maps** — Tailwind-строки остаются в TS, меньше выигрыша

## Последствия

- Каждый крупный UI-компонент может иметь `.module.css`
- Storybook и Vite поддерживают CSS modules из коробки
- Новые компоненты edu-игр — по этому паттерну
