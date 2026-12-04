# Contributing a dataset

Dataset metadata is stored as a BIDS-style tabular pair:

- `docs/assets/data_updated.tsv` — one row per dataset (read by both the web app and these docs).
- `docs/assets/data_updated.json` — BIDS-style JSON sidecar documenting all 53 columns, units, and allowed levels.

To add or update a dataset:

1. Check column definitions in `docs/assets/data_updated.json`.
2. Add or edit a row in `docs/assets/data_updated.tsv` (cohort-level metadata only; never commit scans or subject-level data, and link official DUA portals via `Register` when required).
3. Optionally add a logo at `docs/assets/images/{dataset name}.png` (missing logos fall back to `docs/assets/images/indi.png`).
4. Validate your changes locally and open a pull request.

Report problems or request a dataset in the [issue tracker](https://github.com/blackpearl006/NeuroDataHub/issues).

## Validate and build docs locally

```bash
python3 scripts/validate_catalog.py
pip install -r documentation/requirements.txt
sphinx-build -W --keep-going -b html documentation documentation/_build/html
```
