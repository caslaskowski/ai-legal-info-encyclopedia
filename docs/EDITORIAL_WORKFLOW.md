# Editorial Workflow

This document is the operating manual for the encyclopedia's editorial
process. The [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/)
proved the model: expert authors, editorial gatekeeping, stable citations, and
continuous revision. We adapt it for a smaller field moving much faster.

## Roles

- **Authors** write and steward entries. Practitioner expertise qualifies.
- **Editors** evaluate proposals, assign reviewers, and merge publications.
  Editors hold merge rights on the repository.
- **Reviewers** provide subject-matter review for entries marked
  `peer-reviewed`. Reviewers are credited annually (with consent) but reviews
  are not published.
- **Readers** keep the reference honest by filing revision suggestions.

## The pipeline, stage by stage

### 1. Proposal

All entries begin as an [Article Proposal issue](../.github/ISSUE_TEMPLATE/article-proposal.yml).
An editor responds within roughly two weeks with one of: **accept**,
**accept with scope changes**, **defer** (good topic, wrong time or wrong
overlap), or **decline** with reasons. Topics on the editors' internal
roadmap are pre-vetted; when a proposal matches one, it skips most of the
fit discussion.

### 2. Drafting

Accepted authors receive the [entry template](ARTICLE_TEMPLATE.md) and a
deadline, typically 8–12 weeks. Authors who prefer not to use Git may email
drafts; an editor opens the pull request on their behalf. Version control is
our infrastructure, not our entrance exam.

### 3. Review

Drafts arrive as pull requests against `main`. Two automated checks run on
every PR: front matter validation (`scripts/validate_entries.py`) and a full
site build. Then the human review:

- **Editor review (all entries):** accuracy, scope, sourcing, house style,
  and — non-negotiably — whether the entry pairs capabilities with
  limitations and returns to human stakes.
- **Peer review (entries marked `peer-reviewed`):** two subject experts,
  comments delivered through the PR or relayed by the editor.

Review conversation happens in the open on the PR wherever possible; the
history of how an entry took shape is itself part of the scholarly record.

### 4. Publication

The editor merges the PR. GitHub Pages rebuilds the site automatically; the
entry appears on the homepage under **Recently Published**, in its topic
sections on the Contents page, in the search index, and in the RSS feed. No
additional deployment steps — merging *is* publishing.

### 5. Stewardship and revision

Every entry has a steward of record (initially its author). The revision
cycle:

- Anyone may file an [Entry Revision issue](../.github/ISSUE_TEMPLATE/entry-revision.yml).
- The editor triages it and invites the steward to revise first. If the
  steward is unavailable, the editor recruits a new steward — stewardship
  transfers are recorded in the entry's authors list.
- **Substantive revisions** (new developments, corrected analysis, new
  sections) update `last_revised` and surface under **Recently Revised**.
- **Minor corrections** (typos, dead links) do not change `last_revised`.
- The Git history is the archive: every prior version of every entry remains
  retrievable, satisfying the same preservation instinct that makes SEP's
  archived editions citable.

Editors sweep the collection annually. Any entry untouched for two years
gets a currency check and, if needed, a steward call.

## Conflict of interest rules

- Authors disclose vendor employment, consulting, and funding at proposal.
- Disclosed conflicts do not automatically disqualify — expertise often lives
  inside vendors — but a conflicted author's entry receives peer review from
  reviewers with no ties to the same vendor, and the conflict is noted in the
  entry's front matter discussion on the PR.
- Entries about a specific commercial product cannot be solely authored by
  that product's employees.
- The encyclopedia accepts no sponsorship for entries. None.

## Adding a topic area

Edit `_data/categories.yml` — the Contents page, homepage browse list, and
validation rules all read from that one file. Update the dropdown in
`.github/ISSUE_TEMPLATE/article-proposal.yml` to match (the options list
there is duplicated by necessity; GitHub issue forms cannot read data files).
Then add the area's planned entries to the editors' internal roadmap.

## Governance

Decisions about scope, taxonomy, and editorial policy are discussed in the
repository's Discussions and recorded by amending this document. Disagree
with a policy? Open a discussion and change it — this is a commons, and a
commons is governed by the people who show up.
