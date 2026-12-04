# AGENTS.md

Canonical guidance for AI coding agents (Codex, Claude Code, Antigravity, Copilot, etc.) working in `blackpearl006/NeuroDataHub`.

---

## 1. Project Identity & Verified Architecture

- **What this repo is**: The static web catalog and Sphinx documentation for **NeuroDataHub** (50+ curated public neuroimaging datasets).
- **Companion repo**: [`blackpearl006/neurodatahub-cli`](https://github.com/blackpearl006/neurodatahub-cli) (`pip install neurodatahub-cli`) is the Python CLI downloader. Do not commit shell download scripts or notebooks here.
- **Runtime stack**: Zero-build static site served by GitHub Pages — `index.html` + Vue 2 (CDN full build with template compiler) + native ES modules (`<script type="module" src="docs/js/app.js">`) + modular CSS (`docs/css/*.css`) + Chart.js + noUiSlider.
- **Documentation stack**: Sphinx (`documentation/conf.py`, Furo theme, MyST parser, `nitpicky = True`) built with `-W` (warnings as errors) on Read the Docs (`.readthedocs.yaml`) and GitHub Actions (`.github/workflows/docs.yml`).

---

## 2. Source-of-Truth Files

| File | Role |
| --- | --- |
| `docs/assets/data_updated.tsv` | Primary catalog (53 tab-separated columns, 1 row per dataset). Consumed by both the web app and `documentation/_ext/dataset_pages.py`. |
| `docs/assets/data_updated.json` | BIDS-style JSON sidecar documenting all 53 TSV columns (`Description`, `Units`, `Levels`). Must stay in 1:1 key parity with the TSV header. |
| `docs/assets/demographics_summary.csv` | Pre-aggregated age histogram buckets and sex counts (`dataset,chart,label,count`). |
| `docs/assets/goto2.csv` | Curated pathology-to-dataset recommendations shown on the Dataset Helper page. |
| `docs/assets/images/{DATASET}.png` | Dataset thumbnails (`FCON1000` intentionally falls back to `docs/assets/images/indi.png`). |
| `docs/js/config.js` | Paths, chart palette, age bounds, and the declarative `MODALITIES` icon registry. |
| `docs/js/parsers.js` | Pure TSV/CSV parsers and `fetchNoCache()` (`cache: 'no-store'`). |
| `docs/js/charts.js` | Chart.js age histogram and sex pie chart helpers. |
| `docs/js/components/*.js` | Modular Vue 2 components (`DatasetModal`, `DatasetHelperPage`, `SubmitDatasetPage`, `CliPage`, `VersionHistoryPage`). |
| `docs/js/app.js` | Vue 2 root orchestrator. |
| `docs/css/*.css` | Modular stylesheets loaded in cascade order (`base`, `navigation`, `hero`, `datasets`, `modal`, `pages`, `version-history`). |
| `scripts/validate_catalog.py` | Zero-dependency validator for TSV/sidecar parity, CSVs, orphaned images, HTML/sitemap links, and Sphinx helper smoke checks. |

---

## 3. Non-Negotiable Rules & Boundaries

1. **Zero-build static site (for now)**: Do not introduce npm, Vite, Webpack, or Sass build steps unless explicitly asked by the maintainer. Everything must work directly via `python3 -m http.server 8000` and GitHub Pages.
2. **No browser caching of catalog metadata**: Always fetch TSV/CSV files through `fetchNoCache()` (`{ cache: 'no-store' }`) in `docs/js/parsers.js`. Never persist dataset metadata to `localStorage`, `sessionStorage`, or `IndexedDB`.
3. **Metadata-only & DUA hygiene**: Never commit neuroimaging scans, participant-level tables, credentials, or restricted DUA documents. Cohort-level aggregate counts and official upstream `LINK`/`Register` URLs only.
4. **No orphaned assets**: Every file in `docs/assets/` and `docs/assets/images/` must be actively referenced or matched by a `DATASET` row in `data_updated.tsv`. `scripts/validate_catalog.py` enforces this in CI.
5. **Preserve responsive breakpoints**: When editing CSS, preserve all `@media` queries across `1024px`, `1000px`, `900px`, `768px`, and `600px` and keep stylesheet `<link>` order in `index.html` intact.
6. **Do not break active data paths**: Keep `docs/assets/data_updated.tsv`, `demographics_summary.csv`, and `goto2.csv` at their current paths unless a coordinated migration is approved.

---

## 4. Git, Commit & PR Conventions

Verified from `.github/labeler.yml` and `.github/pull_request_template.md`:

- **Title / commit prefixes** (auto-labeled by `.github/workflows/label_issues_and_PRs.yml`):
  - `[BUG]` or `[FIX]` — Bug fix (`T.0 - Bug`)
  - `[ENH]` — Feature or UX enhancement (`T.1 - Enhancement`)
  - `[MAINT]` / `[MNT]` / `[STY]` / `[TYP]` — Maintenance, cleanup, refactor (`T.2 - Maintenance`)
  - `[DOC]` — Documentation only (`T.3 - Documentation`)
  - `[TST]` — Tests and validation (`T.4 - Testing`)
  - `[DEP]` — Deprecation (`T.5 - Deprecation`)
  - `[REL]` — Release (`T.6 - Release`)
- **PR links**: Every PR should reference an issue (`Closes #<id>` or `Related to #<id>`).

---

## 5. Verification Commands (Run Before Finishing)

```bash
# 1. Validate catalog TSV, BIDS sidecar, CSVs, images, HTML links, sitemap, and Sphinx helper
python3 scripts/validate_catalog.py

# 2. Build Sphinx docs with warnings-as-errors (matches CI and Read the Docs)
sphinx-build -W --keep-going -b html documentation documentation/_build/html

# 3. Serve locally and inspect in browser for zero console/network errors
python3 -m http.server 8000
```

---

## 6. Maintainer Decisions & Customization Prompts

> Fill in the sections below (and delete the `TODO` comments once answered) so every future AI agent knows your exact vision, priorities, and guardrails without guessing.

### 6.1 Canonical Deployment & Construction Banner
<!-- TODO(maintainer):
- Which URL/repo is canonical long-term: `blackpearl006.github.io/NeuroDataHub/` or `neurodatahub.github.io/`?
- When should the yellow `.construction-banner` in `index.html` be removed?
-->
- *Unconfigured — confirm with maintainer before removing `.construction-banner` or changing canonical URLs.*

### 6.2 Coupling with `neurodatahub-cli`
<!-- TODO(maintainer):
- Does `neurodatahub-cli` consume `docs/assets/data_updated.tsv` directly (or via a sync script), or maintain its own independent registry?
- When adding a dataset to `data_updated.tsv`, should an agent also open an issue/PR in `blackpearl006/neurodatahub-cli`?
-->
- *Unconfigured — treat `neurodatahub-cli` as a separate repo unless instructed otherwise.*

### 6.3 BIDS Roadmap & Target Standard
<!-- TODO(maintainer):
- What concrete BIDS capabilities should NeuroDataHub adopt next?
  Examples:
  (a) Add `BIDS_Compliant` / `BIDS_Version` / `BIDS_URI` columns to `data_updated.tsv` + `data_updated.json`
  (b) Provide downloadable `dataset_description.json` / BIDS metadata templates per dataset
  (c) Integrate NiiVue / BIDSvue-style sample image or BIDS-tree previews
  (d) Export cohort selections to Nipoppy (`nipoppy init`) or Neurobagel query links
-->
- *Current state*: BIDS-style tabular sidecar (`data_updated.json`) + BIDS datatype mapping on modality flags (`anat`, `rs-fMRI`, `t-fMRI`, `dwi`, `eeg`, `pet`).

### 6.4 Long-Term Frontend & Testing Stance
<!-- TODO(maintainer):
- Do you want to stay zero-build static HTML/CSS/JS permanently, or eventually migrate to Vite + Vue 3 / Svelte (like `niivue/BIDSvue`)?
- Should browser E2E checks (e.g., Playwright smoke test) or `pytest` be added once the app grows?
-->
- *Current state*: Zero-build Vue 2 + native ES modules; zero-dependency Python stdlib validation (`scripts/validate_catalog.py`).

### 6.5 Dataset Inclusion & DUA Acceptance Policy
<!-- TODO(maintainer):
- What are the mandatory fields / quality bars for accepting a dataset PR?
  (e.g., must have a DOI/peer-reviewed paper? Minimum subject count? Are restricted DUA datasets accepted if `Register` links to the official DUA portal?)
- How are `demographics_summary.csv` and `goto2.csv` generated/updated when a new dataset is added?
-->
- *Unconfigured — ask maintainer before rejecting borderline datasets or fabricating demographic histogram bins.*

### 6.6 AI-Use Disclosure Policy
<!-- TODO(maintainer):
- Do you want contributors to include a mandatory AI-use declaration block in PR descriptions (like `nipoppy/nipoppy`), or standard human-reviewed PR guidelines?
-->
- *Unconfigured — follow standard `.github/pull_request_template.md` checklist.*

### 6.7 Releases & Version History Source of Truth
<!-- TODO(maintainer):
- Should release history live only in `documentation/changelog.md` (Sphinx), or also stay duplicated in `docs/js/components/VersionHistoryPage.js`?
- What is the release process for bumping `CITATION.cff` and minting a new Zenodo DOI?
-->
- *Unconfigured — keep both in sync only when cutting a tagged release.*
