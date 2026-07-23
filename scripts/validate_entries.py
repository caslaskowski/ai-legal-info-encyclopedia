#!/usr/bin/env python3
"""Validate encyclopedia entry front matter.

Run locally with:  python scripts/validate_entries.py
Runs automatically on every pull request that touches _articles/.

Checks, for every Markdown file in _articles/:
  * front matter exists and parses as YAML
  * required fields are present: title, authors, first_published, categories, abstract
  * authors is a list of {name: ...} mappings
  * dates are real dates, and last_revised (if present) is not before first_published
  * every category slug exists in _data/categories.yml
  * filename is lowercase-hyphenated (it becomes the permanent URL)
  * abstract is a sensible length (40+ words) — it doubles as the search snippet
  * status, if present, is "published" or "draft"
"""

import re
import sys
from datetime import date
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
ARTICLES = ROOT / "_articles"
CATEGORIES_FILE = ROOT / "_data" / "categories.yml"

REQUIRED_FIELDS = ["title", "authors", "first_published", "categories", "abstract"]
FILENAME_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*\.md$")
FRONT_MATTER_RE = re.compile(r"\A---\s*\n(.*?)\n---\s*\n", re.DOTALL)


def load_valid_categories():
    with open(CATEGORIES_FILE, encoding="utf-8") as fh:
        data = yaml.safe_load(fh)
    return {c["slug"] for c in data}


def parse_front_matter(path):
    text = path.read_text(encoding="utf-8")
    match = FRONT_MATTER_RE.match(text)
    if not match:
        return None, "no front matter block found (file must begin with ---)"
    try:
        return yaml.safe_load(match.group(1)), None
    except yaml.YAMLError as exc:
        return None, f"front matter is not valid YAML: {exc}"


def check_entry(path, valid_categories):
    errors = []

    if not FILENAME_RE.match(path.name):
        errors.append(
            "filename must be lowercase letters, digits, and hyphens "
            "(it becomes the entry's permanent URL)"
        )

    fm, parse_error = parse_front_matter(path)
    if parse_error:
        return [parse_error]

    for field in REQUIRED_FIELDS:
        if field not in fm or fm[field] in (None, "", []):
            errors.append(f"missing required field: {field}")
    if errors:
        return errors  # no point checking details of fields that are absent

    if not isinstance(fm["authors"], list) or not all(
        isinstance(a, dict) and a.get("name") for a in fm["authors"]
    ):
        errors.append("authors must be a list of items each with a `name:` key")

    if not isinstance(fm["first_published"], date):
        errors.append("first_published must be a date in YYYY-MM-DD form (unquoted)")

    if "last_revised" in fm and fm["last_revised"] is not None:
        if not isinstance(fm["last_revised"], date):
            errors.append("last_revised must be a date in YYYY-MM-DD form (unquoted)")
        elif isinstance(fm["first_published"], date) and fm["last_revised"] < fm["first_published"]:
            errors.append("last_revised is earlier than first_published")

    cats = fm["categories"]
    if not isinstance(cats, list) or not cats:
        errors.append("categories must be a non-empty list of slugs")
    else:
        for slug in cats:
            if slug not in valid_categories:
                errors.append(
                    f"unknown category '{slug}' — add it to _data/categories.yml "
                    "first, or use an existing slug: "
                    + ", ".join(sorted(valid_categories))
                )

    abstract_words = len(str(fm["abstract"]).split())
    if abstract_words < 40:
        errors.append(
            f"abstract is only {abstract_words} words; write at least 40 — "
            "it doubles as the entry's search result and card text"
        )

    if fm.get("status") not in (None, "published", "draft"):
        errors.append("status must be 'published' or 'draft' if present")

    if "related_entries" in fm and fm["related_entries"] is not None:
        if not isinstance(fm["related_entries"], list):
            errors.append("related_entries must be a list of entry filenames (no .md)")

    return errors


def main():
    if not ARTICLES.exists():
        print("No _articles/ directory found; nothing to validate.")
        return 0

    valid_categories = load_valid_categories()
    entries = sorted(ARTICLES.glob("*.md"))
    if not entries:
        print("No entries found in _articles/; nothing to validate.")
        return 0

    failures = 0
    for path in entries:
        errors = check_entry(path, valid_categories)
        if errors:
            failures += 1
            print(f"\nFAIL  _articles/{path.name}")
            for err in errors:
                print(f"      - {err}")
        else:
            print(f"ok    _articles/{path.name}")

    print(f"\n{len(entries)} entries checked, {failures} with problems.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
