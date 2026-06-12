# Spec delta: 009-typing-curriculum

**Change:** changes/003-curriculum-queue-coverage

## ADDED

### REQ-009b — Новые буквы в очередях

**Given** `level > 1`, `newLetters = unlocked(level) \ unlocked(level-1)`,  
**When** `buildInitialQueues(level, seed)`,  
**Then** ∀ `c ∈ newLetters` — `c` встречается хотя бы в одной ячейке четырёх очередей.

### REQ-009c — Полное покрытие пула (начальные очереди)

**Given** `unlocked.length ≤ 12` (4 очереди × 3),  
**When** `buildInitialQueues` успешно,  
**Then** ∀ `c ∈ unlocked` — `c` встречается ≥1 раз в очередях.

**Given** `unlocked.length > 12`,  
**Then** REQ-009b достаточно; остальные буквы появляются через refill (REQ-009d).

### REQ-009d — Refill с ротацией пула `[ASSUMED]`

**Given** сдвиг очереди на уровне N,  
**When** `pickNextLetter` / curriculum refill,  
**Then** среди допустимых букв предпочтение буквам с **минимальным** числом вхождений во все очереди (tie-break: seeded shuffle).

## MODIFIED

### NFR-002

Было: все буквы в очередях ∈ unlocked.  
Стало: + обратное — все unlocked представлены в **начальных** очередях (REQ-009c).

## OPTIONAL (если approval A или D)

### REQ-009e — Ранний лабиринт и направления

**Given** `level ≤ 3`,  
**When** `generateMaze`,  
**Then** кратчайший путь от старта до финиша содержит шаги минимум в **3** из 4 направлений `{up, down, left, right}`.

## Tests (ADDED)

- `buildInitialQueues(2, seed)` — для 100 seeds: `Ы` и `Д` ∈ union(queues)
- `buildInitialQueues(level)` — `assertAllLettersRepresented` levels 1…10
