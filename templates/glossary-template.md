# Glossary: [PROJECT_NAME]

Единая терминология проекта. Новые термины добавляются через `sdd-maintain` при изменении scope.

| Термин | Определение | Контекст | EN identifier (код) |
|--------|-------------|----------|---------------------|
| Игра | Самостоятельный npm-пакет с одним обучающим сценарием | Архитектура | `Game` |
| Уровень | Единица прогрессии внутри игры | Gameplay | `Level` |
| Мастерство | Степень усвоения элемента (буква, слово) | Adaptive learning | `Mastery` |
| Сессия | Непрерывный период игры ребёнка | Analytics | `Session` |
| Story | Storybook story, демонстрирующая одно UI-состояние | Dev/QA | `Story` |
| Orchestrator | Мастер-приложение, объединяющее игры-пакеты | Platform | `Orchestrator` |
| [TERM] | [DEFINITION] | [CONTEXT] | `[IDENTIFIER]` |

## Соглашения

- Русский — в PRD, UX-копирайте, документации
- Английский — в code identifiers, file names, npm package names
- При конфликте терминов — этот glossary является source of truth
