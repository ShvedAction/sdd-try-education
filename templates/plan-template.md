# Plan: [FEATURE_NAME]

**Spec:** [SPEC_PATH]  
**Дата:** [DATE]  
**Статус:** [STATUS]

## Constitution check

- [ ] Соответствует [constitution.md](../../docs/sdd/constitution.md)
- [ ] Storybook coverage запланирован
- [ ] Standalone dev/storybook не нарушены

## Technical approach

[APPROACH_SUMMARY]

## File changes

### New files

| Path | Purpose |
|------|---------|
| `src/[path]` | [PURPOSE] |
| `src/[path].stories.tsx` | Storybook states |

### Modified files

| Path | Change |
|------|--------|
| `[path]` | [CHANGE] |

## Data model

См. [data-model.md](./data-model.md)

## State machine (if applicable)

```
[STATE_DIAGRAM_OR_DESCRIPTION]
```

## ADR triggers

| Решение | ADR needed? |
|---------|-------------|
| [DECISION] | Yes → `docs/adr/NNNN-*.md` |

## Validation commands

```bash
npm run typecheck
npm run lint
npm run test
npm run storybook
```

## Risks

| Risk | Mitigation |
|------|------------|
| [RISK] | [MITIGATION] |
