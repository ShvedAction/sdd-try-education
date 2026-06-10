# Data model: [FEATURE_NAME]

**Plan:** [PLAN_PATH]  
**Дата:** [DATE]

## Entities

### [ENTITY_NAME]

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| [field] | [type] | [constraints] | [desc] |

## Relationships

- [ENTITY_A] 1→N [ENTITY_B]

## Storage (MVP)

| Entity | Storage | Key pattern |
|--------|---------|-------------|
| Progress | localStorage | `@[SCOPE]/[game]/progress` |
| Settings | localStorage | `@[SCOPE]/[game]/settings` |

## Derived fields

- `[field]` = [formula/logic]

## Validation rules

- [RULE_1]
