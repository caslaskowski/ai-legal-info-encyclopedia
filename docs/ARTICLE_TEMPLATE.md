# Entry Template

Copy everything in the code block below into a new file in `_articles/`. Name the
file in lowercase-with-hyphens — `citators-and-treatment-signals.md`, not
`Citators.md` — because the filename becomes the entry's permanent URL and
permanent URLs are a promise we keep.

```markdown
---
# ------------------------------------------------------------------
# REQUIRED FIELDS — the validation workflow rejects entries missing any
# ------------------------------------------------------------------
title: "Your Entry Title in Title Case"

authors:
  - name: "First Author"
    affiliation: "Institution or role"     # affiliation is optional
  # - name: "Second Author"                # add more as needed

first_published: 2026-01-15                # YYYY-MM-DD, unquoted

categories: [foundations]                  # slugs from _data/categories.yml;
                                           # one or two, rarely three

abstract: >
  150–300 words. This doubles as your entry's search snippet, card text,
  and first impression. State what the entry covers, what it deliberately
  omits, and — per house style — pair the promise with the peril.

# ------------------------------------------------------------------
# OPTIONAL FIELDS
# ------------------------------------------------------------------
# last_revised: 2026-06-01     # add ONLY when making a substantive revision;
                               # minor typo fixes do not change this date
keywords: [three, to, eight, search, terms]
related_entries: [other-entry-filename, another-entry-filename]   # no .md
status: published              # or "draft" to keep it out of the live site
review: "editor-reviewed"      # or "peer-reviewed" once double review is done
---

Open with something concrete — an incident, a question your patrons actually
ask, a decision a reader must make — then pivot to the systemic issue the
entry addresses.

## First Major Section

Use `##` for major sections; the entry page builds its numbered table of
contents from them automatically, in the style of the Stanford Encyclopedia
of Philosophy. Use `###` for subsections. Define every term of art on first
use, plainly.

## What This Means for Our Work

House convention: every entry, however technical, returns to people — the
patrons, students, litigants, and communities the topic touches — and tells
the professional reader what to *do* with what they now know.

## Bibliography

Cite generously and concretely. Name researchers, name projects, link to
sources. Format citations consistently within the entry; Bluebook or
author-date are both acceptable.
```

## Style notes (the short version)

- Write for the intelligent non-specialist. No gatekeeping jargon; if jargon
  is necessary, define it immediately.
- Take positions. Qualifications should be substantive limitations, not
  defensive throat-clearing.
- Analogies are welcome when they serve a technical or ethical point.
- Reference articles, not hot takes: write for the reader five years out.

The full editorial process is in [`EDITORIAL_WORKFLOW.md`](EDITORIAL_WORKFLOW.md).
