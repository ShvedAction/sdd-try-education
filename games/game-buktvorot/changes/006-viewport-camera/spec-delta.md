# Spec delta: 006-procedural-maze + PRD

**Change:** changes/006-viewport-camera  
**Targets:** `specs/006-procedural-maze/spec.md`, `docs/sdd/prd.md`, `specs/010-viewport-camera/spec.md`

## MODIFIED — spec 006

### REQ-001 (generateMaze)

- **ADD:** `size = getMazeGridSize(level)` передаётся в `generateMaze`, не константа 15.

### ADDED — spec 006

| ID | Given | When | Then |
|----|-------|------|------|
| REQ-006b | `level` | `getMazeGridSize(level)` | Нечётное ≥ 15; L1=15; +2 за level; cap 27 |
| REQ-006c | `level` N | `generateLevel` | `grid.length === getMazeGridSize(N)` |

### SUPERSEDED assumptions

- «Размер MVP 15×15 фикс» → размер по level
- spec 006 EDGE-003 RETRY regen — уже **008**: same maze on RETRY

## ADDED — PRD US-010

См. `specs/010-viewport-camera/spec.md`.

## Storybook

| Component | States |
|-----------|--------|
| `MazeViewport` | Level1Overflow, CameraCentered, FinishOffScreenEast |
| `FinishEdgeIndicator` | Hidden, NorthEast, South |
