"""Sphinx configuration for the NeuroDataHub documentation."""

project = "NeuroDataHub"
author = "Ninad Aithal"
copyright = "NeuroDataHub contributors"

extensions = [
    "myst_parser",
    "sphinx_copybutton",
]

nitpicky = True

exclude_patterns = ["_build"]

html_theme = "furo"
html_title = "NeuroDataHub"
html_static_path = []

myst_enable_extensions = ["colon_fence", "fieldlist"]
myst_heading_anchors = 3
