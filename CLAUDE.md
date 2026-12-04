# CLAUDE.md

Read [AGENTS.md](AGENTS.md) and [ARCHITECTURE.md](ARCHITECTURE.md) before making any changes in this repository.

`AGENTS.md` is the single source of truth for project architecture, BIDS sidecar rules, no-cache and DUA constraints, commit/PR prefixes, and verification commands across all AI agents (including Claude Code).

Quick verification before finishing any change:

```bash
python3 scripts/validate_catalog.py
sphinx-build -W --keep-going -b html documentation documentation/_build/html
```
