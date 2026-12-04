# Architecture

NeuroDataHub is a zero-build static web application paired with a Sphinx documentation site. Both consume a single BIDS-style tabular dataset catalog.

## High-Level Data Flow

```mermaid
flowchart LR
    TSV["docs/assets/data_updated.tsv"] --> Parsers["docs/js/parsers.js (cache: no-store)"]
    Sidecar["docs/assets/data_updated.json (BIDS sidecar)"] --> Validator["scripts/validate_catalog.py"]
    TSV --> Validator
    TSV --> SphinxExt["documentation/_ext/dataset_pages.py"]
    Demo["docs/assets/demographics_summary.csv"] --> Parsers
    Recs["docs/assets/goto2.csv"] --> Parsers
    Parsers --> App["docs/js/app.js (Vue 2 root)"]
    App --> Components["docs/js/components/*.js"]
    App --> Charts["docs/js/charts.js (Chart.js)"]
    SphinxExt --> RTD["Read the Docs (Furo + MyST)"]
```

## Layers

### 1. Catalog & Metadata Layer (`docs/assets/`)
- **`data_updated.tsv`**: Tab-separated table of 50+ datasets across 53 columns (demographics, modalities, design, platform, registration/DUA URLs, publications).
- **`data_updated.json`**: BIDS-style JSON sidecar documenting every column of `data_updated.tsv` (`Description`, `Units`, `Levels`, BIDS datatype notes). Enforced to stay in 1:1 header parity by `scripts/validate_catalog.py`.
- **`demographics_summary.csv`**: Pre-aggregated age histogram bins and sex counts rendered by Chart.js in the dataset modal.
- **`goto2.csv`**: Curated pathology-to-dataset guidance powering the Dataset Helper view.
- **`images/`**: Dataset thumbnails named `{DATASET}.png` (falling back to `indi.png`, used intentionally by `FCON1000`), brand assets (`logo_nobg.png`, `brain_hero.png`, `favicon.ico`), and 10 modality icons under `images/logos/`.

### 2. Modular Static Frontend (`index.html`, `docs/css/`, `docs/js/`)
No bundler or build step is required — browsers load native ES modules directly, so `python3 -m http.server` and GitHub Pages behave identically.

- **`index.html`**: Minimal shell containing SEO/JSON-LD metadata, modular CSS `<link>` tags in cascade order, sidebar/navbar, Home view (hero + filters + grid/table), secondary component tags, and footer.
- **Stylesheets (`docs/css/`)**:
  - `base.css`: Reset, typography, page containers, construction banner, footer, utilities.
  - `navigation.css`: Sidebar drawer, toggle button, overlay, navbar, mobile sidebar breakpoints.
  - `hero.css`: Hero grid, static placeholder, desktop intro cards.
  - `datasets.css`: Modern filters, noUiSlider customization, grid cards, responsive data table.
  - `modal.css`: Dataset detail modal, 2-column layout, modality tooltips, publication cards.
  - `pages.css`: Dataset Helper, Submit Dataset, and NeuroDataHub CLI page styles.
  - `version-history.css`: Expandable CLI release timeline styles.
- **JavaScript (`docs/js/`)**:
  - `config.js`: File paths, age bounds, chart palette, declarative `MODALITIES` registry.
  - `parsers.js`: `fetchNoCache()` (`{ cache: 'no-store' }`), TSV/CSV parsers, string/number utilities.
  - `charts.js`: Chart.js age histogram and sex pie chart lifecycle helpers.
  - `clipboard.js`: Copy-to-clipboard utility for CLI code blocks.
  - `components/`: Vue 2 components (`DatasetModal`, `DatasetHelperPage`, `SubmitDatasetPage`, `CliPage`, `VersionHistoryPage`).
  - `app.js`: Root Vue 2 instance managing state, filters, reactive `windowWidth` resize tracking, noUiSlider, modal lifecycle, and keyboard shortcuts.

### 3. Documentation & CI (`documentation/`, `scripts/`, `.github/`)
- **`documentation/_ext/dataset_pages.py`**: Sphinx extension hooked to `builder-inited` that generates `documentation/datasets/pages/{slug}.md` (gitignored) directly from `docs/assets/data_updated.tsv`, guaranteeing docs cannot drift from the catalog.
- **`scripts/validate_catalog.py`**: Standard-library-only CI gate validating TSV/sidecar parity, CSV structure, image hygiene (zero orphans), HTML/sitemap local links, and Sphinx helper output.
- **Workflows**:
  - `.github/workflows/validate.yml`: Runs `scripts/validate_catalog.py`.
  - `.github/workflows/docs.yml`: Builds Sphinx docs with `-W --keep-going`.
  - `.github/workflows/label_issues_and_PRs.yml`: Auto-labels issues/PRs from title prefixes in `.github/labeler.yml`.

---

## Planned Evolution (Maintainer Notes)

<!-- TODO(maintainer): Record upcoming architectural milestones here so contributors and agents design compatible changes:
1. Planned UI enhancements (e.g., dataset-grid-first landing page + floating Home button in a dedicated [ENH] PR).
2. Planned BIDS standardization steps (e.g., per-dataset BIDS compliance badges, sample NiiVue/BIDSvue inspection, or Nipoppy/Neurobagel links).
3. Whether/when to transition from Vue 2 CDN to Vue 3 or Vite/Svelte.
-->
- **Next UI milestone (deferred from `#1`)**: Dataset-grid-first landing view with a floating Home button (to be tracked in a dedicated `[ENH]` issue/PR).
- **BIDS evolution**: Expand `data_updated.tsv` + `data_updated.json` toward richer BIDS metadata descriptors and validation.
