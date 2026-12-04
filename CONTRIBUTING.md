# Contributing to NeuroDataHub

Thank you for helping make open neuroimaging datasets easier to find, compare, and access!

All participants are expected to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

---

## Ways to Contribute

- **Add or update a dataset** in `docs/assets/data_updated.tsv`
- **Request a dataset** using our [Dataset Request issue template](https://github.com/blackpearl006/NeuroDataHub/issues/new?template=dataset_request.yml)
- **Fix metadata or broken links** (DOIs, upstream homepages, DUA registration URLs)
- **Improve BIDS alignment, documentation, or modular frontend code**

---

## Adding or Updating a Dataset

Dataset metadata lives in a single BIDS-style tabular pair:

- **Table**: `docs/assets/data_updated.tsv` (one row per dataset, 53 tab-separated columns)
- **Sidecar dictionary**: `docs/assets/data_updated.json` (documents every column's meaning, units, and allowed values)

### Steps

1. **Review the schema** in `docs/assets/data_updated.json`.
2. **Add or edit a row** in `docs/assets/data_updated.tsv`:
   - Keep `DATASET` unique and concise.
   - Set modality flags (`anat`, `rs-fMRI`, `t-fMRI`, `dwi`, `eeg`, `pet`, `cognitive`, `behavioural`, `genetics`, `fluid_biomarkers`) strictly to `0` or `1`.
   - Include the canonical upstream homepage in `LINK` and, if registration or a Data Use Agreement (DUA) is required, link the official portal in `Register`.
   - **Metadata only**: Never commit neuroimaging files, subject-level phenotypic tables, PHI/PII, or restricted DUA documents.
3. **Add a dataset thumbnail** (optional):
   - Place a reasonably sized PNG at `docs/assets/images/{DATASET}.png`.
   - If omitted, the UI falls back to `docs/assets/images/indi.png` (if intentional, add the dataset ID to `ALLOWED_FALLBACK_DATASETS` in `scripts/validate_catalog.py`).
4. **Update `docs/assets/data_updated.json`** if you propose adding or changing any TSV column.
5. **Run local validation and docs build** (see below) before opening your pull request.

---

## Local Validation & Testing

Run both CI checks locally before pushing:

```bash
# 1. Validate TSV, BIDS sidecar parity, CSVs, images, HTML links, and sitemap
python3 scripts/validate_catalog.py

# 2. Build Sphinx documentation with warnings as errors
pip install -r documentation/requirements.txt
sphinx-build -W --keep-going -b html documentation documentation/_build/html

# 3. Preview the static web app locally
python3 -m http.server 8000
```

Optional pre-commit hooks (trailing whitespace, YAML/JSON/XML syntax, large-file guard, codespell):

```bash
pip install pre-commit
pre-commit install
pre-commit run --all-files
```

---

## Pull Request & Commit Conventions

We use prefixed PR titles (automatically labeled via `.github/labeler.yml`):

| Prefix | Meaning |
| --- | --- |
| `[BUG]` / `[FIX]` | Bug fix |
| `[ENH]` | New feature or dataset addition |
| `[MAINT]` | Maintenance, cleanup, refactoring |
| `[DOC]` | Documentation updates |
| `[TST]` | Tests or validation checks |
| `[DEP]` | Deprecation |
| `[REL]` | Release |

Every pull request should:
1. Link to a GitHub issue using `Closes #<issue-number>` (or `Related to #<issue-number>`).
2. Pass `Validate Catalog & Assets` and `Docs` GitHub Actions workflows.
3. Keep changes focused and avoid committing unreferenced files or build outputs.

<!-- TODO(maintainer): Add explicit AI-use declaration rules or dataset inclusion thresholds here if desired (see AGENTS.md section 6). -->
