---
name: sdd-dev-env
description: >-
  Node.js and nvm setup for edu game repos on macOS (incl. Apple Silicon).
  Use before npm install, scaffold, or when Node version errors occur. Covers
  .nvmrc, engines field, and version policy for Vite/Storybook/Vitest stack.
---

# SDD Dev Environment — Node & nvm

## Version policy (platform default)

| Node | Status (2026) | Use |
|------|---------------|-----|
| 18.x | End-of-life | **Не использовать** |
| 20.x | Maintenance | Работает, но короткий горизонт |
| **22.x** | Maintenance LTS | **Рекомендуемый default** — максимум совместимости с Vite 6, Storybook 8, Vitest 3 |
| 24.x | Active LTS | Ок для новых проектов, если нужен самый свежий LTS |
| 26.x | Current | **Не для production scaffold** — LTS с осени 2026 |

**Решение платформы:** `.nvmrc` → `22` (последний 22.x через nvm).

**Mac M1 (arm64):** официальные бинарники Node — проблем нет. Rosetta не нужна.

## Vite 6 requirement

Vite 6 ожидает **Node 20.19+** или **22.12+**. Node 18 и старые 20.x — риск ошибок при `npm run dev`.

## Per-repo files

Every game-repo scaffold **must** include:

```
.nvmrc              # single line: 22
package.json        # "engines": { "node": ">=22.12.0" }
```

Optional root `cur_agnt/.nvmrc` with same version for meta-repo work.

## nvm workflow

```bash
# One-time: install pinned major
nvm install 22
nvm alias default 22   # optional, user choice

# Per session / per repo
cd games/game-buktvorot
nvm use                # reads .nvmrc
node -v                # expect v22.x.x
npm install
```

If `nvm use` fails — `nvm install` first.

## Before npm install (agent checklist)

1. Run `node -v` in target directory
2. If not 22.x or 24.x LTS → ask user to `nvm use` or `nvm install 22`
3. Do **not** run `npm install` on Node 18
4. After install: `npm run typecheck && npm run test`

## Package manager

- Default: **npm** (no extra tooling)
- Orchestrator monorepo later: **pnpm** — отдельный ADR

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| `EBADENGINE` warnings | `nvm use` → Node 22+ |
| Vite crypto error | Node too old, upgrade |
| Storybook fails on M1 | Usually Node version; rare native dep — use Node 22 LTS |

## Scaffold handoff

After `sdd-init` + before `npm install`:

1. Write `.nvmrc` + `engines`
2. Remind user: `nvm use && npm install`
3. Read this skill when scaffolding game repos
