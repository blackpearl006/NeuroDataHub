# NeuroDataHub

[![Live Web App](https://img.shields.io/badge/web%20app-GitHub%20Pages-4CAF50?logo=github)](https://blackpearl006.github.io/NeuroDataHub/)
[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.15687811.svg)](https://doi.org/10.5281/zenodo.15687811)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![CLI on PyPI](https://img.shields.io/pypi/v/neurodatahub-cli?label=neurodatahub-cli)](https://pypi.org/project/neurodatahub-cli/)

**NeuroDataHub** is an open-access catalog and web application for discovering, comparing, and accessing **50+ curated public neuroimaging datasets** (50,000+ brain scans across structural MRI, resting-state/task fMRI, DWI, EEG, PET, cognitive, behavioural, genetics, and fluid biomarkers).

NeuroDataHub consists of two companion repositories:

- **Web catalog & documentation (this repo)**: Zero-build static SPA + BIDS-style TSV/JSON dataset catalog + Sphinx documentation.
- **Downloader CLI ([`neurodatahub-cli`](https://github.com/blackpearl006/neurodatahub-cli))**: Python CLI (`pip install neurodatahub-cli`) for downloading datasets and brain atlases from INDI, OpenNeuro, ReproBrainChart, IDA-LONI, and independent repositories.

---

## Data Governance & DUA Notice

- **Catalog metadata only**: This repository hosts **public cohort-level metadata and pre-aggregated demographic counts only**. It never hosts neuroimaging scans, participant-level tabular records, or protected health information (PHI/PII).
- **Respect upstream DUAs**: Many listed datasets (e.g., ADNI, PPMI, HCP, CamCAN, AIBL) require institutional registration or signing a Data Use Agreement (DUA). Always follow the dataset's official `LINK` and `Register` portal before downloading or redistributing data.
- **No stale browser caching**: The web app fetches `data_updated.tsv`, `demographics_summary.csv`, and `goto2.csv` with `cache: 'no-store'` and never persists dataset metadata to `localStorage` or `sessionStorage`.

---

## Repository Structure

```text
NeuroDataHub/
├── index.html                        # Static SPA shell (Vue 2 + native ES modules, zero build step)
├── docs/
│   ├── assets/
│   │   ├── data_updated.tsv          # Single source of truth for all 50+ datasets
│   │   ├── data_updated.json         # BIDS-style JSON sidecar documenting all 53 TSV columns
│   │   ├── demographics_summary.csv  # Pre-aggregated age histogram & sex counts
│   │   ├── goto2.csv                 # Curated recommendations for Dataset Helper
│   │   └── images/                   # Active dataset thumbnails & modality icons
│   ├── css/                          # Modular stylesheets (base, navigation, hero, datasets, modal, pages, version-history)
│   └── js/                           # Modular ES-module app (config, parsers, charts, clipboard, app, components/)
├── documentation/                    # Read the Docs / Sphinx documentation source (Furo + MyST)
│   └── _ext/dataset_pages.py         # Auto-generates one Sphinx page per row of data_updated.tsv
├── scripts/
│   └── validate_catalog.py           # Zero-dependency catalog, BIDS sidecar, asset & sitemap validator
├── AGENTS.md                         # Canonical instructions for AI coding agents
├── ARCHITECTURE.md                   # System architecture & data-flow reference
├── CONTRIBUTING.md                   # How to add datasets, follow commit rules, and open PRs
├── CITATION.cff                      # Machine-readable citation metadata (Zenodo DOI)
└── LICENSE                           # MIT License
```

---

## Local Development

No Node.js, npm, or bundler is required.

### 1. Run the web app locally

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000> in your browser.

### 2. Validate catalog, BIDS sidecar, assets, and sitemap

```bash
python3 scripts/validate_catalog.py
```

### 3. Build Sphinx documentation locally (strict warnings-as-errors)

```bash
pip install -r documentation/requirements.txt
sphinx-build -W --keep-going -b html documentation documentation/_build/html
```

---

## Contributing

Contributions are welcome — especially new public neuroimaging datasets, metadata corrections, BIDS alignment improvements, and documentation updates.

- Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.
- See [AGENTS.md](AGENTS.md) and [ARCHITECTURE.md](ARCHITECTURE.md) for codebase conventions and design boundaries.
- Use our [GitHub Issue Templates](https://github.com/blackpearl006/NeuroDataHub/issues/new/choose) to request a dataset or report a bug.

---

## Citation

If you use NeuroDataHub in your research, please cite [CITATION.cff](CITATION.cff) or use the Zenodo DOI:

> Aithal, N. (2025). *NeuroDataHub* (Version 2). Zenodo. <https://doi.org/10.5281/zenodo.15687811>

---

## License & Attribution

- Code and documentation are licensed under the [MIT License](LICENSE).
- Initial page styling drew inspiration from the [Clarity Template](https://github.com/lorenmt/clarity-template) (CC BY-SA 4.0).
