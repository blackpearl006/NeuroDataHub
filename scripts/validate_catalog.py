#!/usr/bin/env python3
"""Validate NeuroDataHub catalog metadata, BIDS-style sidecar, assets, and docs hooks.

Zero-dependency Python 3.12 script (standard library only) designed to run locally
and in GitHub Actions CI without requiring pytest or Node.js.
"""

from __future__ import annotations

import csv
import importlib.util
import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TSV_PATH = ROOT / "docs" / "assets" / "data_updated.tsv"
SIDECAR_PATH = ROOT / "docs" / "assets" / "data_updated.json"
DEMOGRAPHICS_PATH = ROOT / "docs" / "assets" / "demographics_summary.csv"
RECOMMENDATIONS_PATH = ROOT / "docs" / "assets" / "goto2.csv"
IMAGES_DIR = ROOT / "docs" / "assets" / "images"
INDEX_HTML = ROOT / "index.html"
SITEMAP_XML = ROOT / "sitemap.xml"
SPHINX_EXT = ROOT / "documentation" / "_ext" / "dataset_pages.py"

MODALITY_COLUMNS = [
    "anat",
    "rs-fMRI",
    "t-fMRI",
    "dwi",
    "eeg",
    "pet",
    "cognitive",
    "behavioural",
    "genetics",
    "fluid_biomarkers",
]

# Datasets that intentionally rely on docs/assets/images/indi.png fallback
ALLOWED_FALLBACK_DATASETS = {"FCON1000"}

# Static non-dataset images referenced by index.html, meta tags, or JS components
STATIC_REQUIRED_IMAGES = {
    "brain_hero.png",
    "favicon.ico",
    "indi.png",
    "logo_nobg.png",
    "logos/anat.png",
    "logos/behavioural.png",
    "logos/cognitive.png",
    "logos/dwi.png",
    "logos/eeg.png",
    "logos/fluid.png",
    "logos/genetics.png",
    "logos/pet.png",
    "logos/rs_fmri.png",
    "logos/t_fmri.png",
}


def validate_catalog(errors: list[str], warnings: list[str]) -> list[dict[str, str]]:
    """Validate data_updated.tsv against data_updated.json BIDS-style sidecar."""
    if not TSV_PATH.exists():
        errors.append(f"Missing primary catalog: {TSV_PATH.relative_to(ROOT)}")
        return []
    if not SIDECAR_PATH.exists():
        errors.append(f"Missing BIDS-style sidecar: {SIDECAR_PATH.relative_to(ROOT)}")
        return []

    sidecar = json.loads(SIDECAR_PATH.read_text(encoding="utf-8"))
    if not isinstance(sidecar, dict):
        errors.append("data_updated.json must be a JSON object keyed by TSV column names.")
        return []

    raw_lines = [
        line.rstrip("\r\n")
        for line in TSV_PATH.read_text(encoding="utf-8").splitlines()
        if line.strip()
    ]
    header = raw_lines[0].split("\t")

    # 1:1 column parity between TSV header and BIDS-style JSON sidecar
    missing_in_sidecar = [c for c in header if c not in sidecar]
    extra_in_sidecar = [c for c in sidecar if c not in header]
    if missing_in_sidecar:
        errors.append(f"Columns missing from data_updated.json: {missing_in_sidecar}")
    if extra_in_sidecar:
        errors.append(f"Unknown keys in data_updated.json not in TSV: {extra_in_sidecar}")

    for idx, line in enumerate(raw_lines[1:], start=2):
        cols = line.split("\t")
        if len(cols) != len(header):
            errors.append(
                f"data_updated.tsv line {idx}: expected {len(header)} columns, got {len(cols)}"
            )

    with TSV_PATH.open(newline="", encoding="utf-8") as fh:
        rows = list(csv.DictReader(fh, delimiter="\t"))

    seen_names: set[str] = set()
    for idx, row in enumerate(rows, start=2):
        name = (row.get("DATASET") or "").strip()
        if not name:
            errors.append(f"data_updated.tsv line {idx}: empty DATASET identifier")
            continue
        if name in seen_names:
            errors.append(f"data_updated.tsv line {idx}: duplicate DATASET '{name}'")
        seen_names.add(name)

        for mod in MODALITY_COLUMNS:
            val = (row.get(mod) or "").strip()
            if val not in ("0", "1"):
                errors.append(
                    f"data_updated.tsv line {idx} ({name}): invalid modality flag {mod}='{val}' (expected 0 or 1)"
                )

        # Warn (non-blocking) on whitespace inside populated URLs
        for url_col in ("LINK", "Publication", "Register"):
            url = (row.get(url_col) or "").strip()
            if url and url.upper() != "NA":
                if not url.startswith(("http://", "https://")) or " " in url:
                    warnings.append(
                        f"data_updated.tsv line {idx} ({name}): suspect URL in {url_col}: '{url}'"
                    )

    return rows


def validate_csv_files(errors: list[str]) -> None:
    """Validate demographics_summary.csv and goto2.csv structure."""
    if not DEMOGRAPHICS_PATH.exists():
        errors.append("Missing docs/assets/demographics_summary.csv")
    else:
        with DEMOGRAPHICS_PATH.open(newline="", encoding="utf-8") as fh:
            rows = list(csv.reader(fh))
        if len(rows) < 2:
            errors.append("demographics_summary.csv has no data rows")
        for idx, row in enumerate(rows[1:], start=2):
            if len(row) != 4:
                errors.append(f"demographics_summary.csv line {idx}: expected 4 columns, got {len(row)}")
                break

    if not RECOMMENDATIONS_PATH.exists():
        errors.append("Missing docs/assets/goto2.csv")
    else:
        with RECOMMENDATIONS_PATH.open(newline="", encoding="utf-8") as fh:
            rows = list(csv.reader(fh))
        if len(rows) < 2:
            errors.append("goto2.csv has no data rows")
        for idx, row in enumerate(rows[1:], start=2):
            if len(row) < 8:
                errors.append(f"goto2.csv line {idx}: expected >= 8 columns, got {len(row)}")
                break


def validate_images(rows: list[dict[str, str]], errors: list[str], warnings: list[str]) -> None:
    """Ensure every active image exists and no orphaned images accumulate."""
    dataset_names = {(r.get("DATASET") or "").strip() for r in rows if (r.get("DATASET") or "").strip()}
    actual_images = {
        p.relative_to(IMAGES_DIR).as_posix()
        for p in IMAGES_DIR.rglob("*")
        if p.is_file()
    }

    expected_images = set(STATIC_REQUIRED_IMAGES)
    for name in sorted(dataset_names):
        img = f"{name}.png"
        if img in actual_images:
            expected_images.add(img)
        elif name not in ALLOWED_FALLBACK_DATASETS:
            warnings.append(f"Dataset '{name}' has no dedicated docs/assets/images/{img} (will fall back to indi.png)")

    missing_static = sorted(STATIC_REQUIRED_IMAGES - actual_images)
    if missing_static:
        errors.append(f"Missing required static images under docs/assets/images/: {missing_static}")

    orphans = sorted(actual_images - expected_images)
    if orphans:
        errors.append(f"Unreferenced image files in docs/assets/images/: {orphans}")


def validate_html_and_sitemap(errors: list[str]) -> None:
    """Verify local docs/ references in index.html and sitemap.xml resolve on disk."""
    html = INDEX_HTML.read_text(encoding="utf-8")
    local_refs = set(re.findall(r'(?:href|src)="(\.?/?docs/[^"$]+)"', html))
    for ref in sorted(local_refs):
        clean = ref.lstrip("./")
        if not (ROOT / clean).exists():
            errors.append(f"Broken local asset reference in index.html: {ref}")

    # Validate sitemap XML and any local docs/ URLs
    try:
        tree = ET.parse(SITEMAP_XML)
        root_el = tree.getroot()
    except ET.ParseError as exc:
        errors.append(f"Invalid XML in sitemap.xml: {exc}")
        return

    ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    prefix = "https://blackpearl006.github.io/NeuroDataHub/"
    for loc_el in root_el.findall("sm:url/sm:loc", ns):
        url = (loc_el.text or "").strip()
        if url.startswith(prefix):
            rel = url[len(prefix) :]
            if rel and not rel.startswith("#"):
                if not (ROOT / rel).exists():
                    errors.append(f"sitemap.xml points to missing local file: {rel}")


def validate_sphinx_extension(rows: list[dict[str, str]], errors: list[str]) -> None:
    """Smoke-test documentation/_ext/dataset_pages.py helper functions."""
    if not SPHINX_EXT.exists():
        errors.append("Missing Sphinx extension: documentation/_ext/dataset_pages.py")
        return

    spec = importlib.util.spec_from_file_location("dataset_pages", SPHINX_EXT)
    if spec is None or spec.loader is None:
        errors.append("Failed to load documentation/_ext/dataset_pages.py")
        return

    module = importlib.util.module_from_spec(spec)
    prev_bytecode = sys.dont_write_bytecode
    sys.dont_write_bytecode = True
    try:
        spec.loader.exec_module(module)
    finally:
        sys.dont_write_bytecode = prev_bytecode

    if rows:
        sample = rows[0]
        slug = module._slug(sample["DATASET"])
        rendered = module._render(sample)
        if not slug or f"# {sample['DATASET'].strip()}" not in rendered:
            errors.append("Sphinx dataset_pages._render() produced unexpected output")


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []

    rows = validate_catalog(errors, warnings)
    validate_csv_files(errors)
    validate_images(rows, errors, warnings)
    validate_html_and_sitemap(errors)
    validate_sphinx_extension(rows, errors)

    for warning in warnings:
        print(f"WARNING: {warning}")

    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        print(f"\nValidation FAILED with {len(errors)} error(s).", file=sys.stderr)
        return 1

    print(
        f"Validation PASSED: {len(rows)} datasets verified against BIDS-style sidecar, "
        f"0 orphaned images, all local HTML/sitemap references valid ({len(warnings)} warning(s))."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
