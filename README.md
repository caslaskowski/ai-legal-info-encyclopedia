# The Encyclopedia of AI & Legal Information

An open-access, peer-reviewed reference on artificial intelligence and legal
information, written by and for law librarians, legal technologists,
educators, judges, and the legal academy. Structurally inspired by the
[Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/): expert
authors, editorial review, stable citations, and entries that are revised —
in the open — as the field moves.

The profession should not wait for someone else to write its reference work.
This repository is the infrastructure for writing it ourselves.

## What is in the box

- **A complete Jekyll site** that deploys to GitHub Pages with zero build
  configuration: homepage with recently published and recently revised
  entries, a Contents page organized by topic area, an alphabetical index,
  SEP-style entry pages with auto-numbered section contents and suggested
  citations, RSS feed, and sitemap.
- **Client-side search** across titles, abstracts, authors, keywords, and
  full text — no external services, no dependencies, scales to hundreds of
  entries (`search.json` + `assets/js/search.js`).
- **A proposal pipeline** built on GitHub issue forms: structured article
  proposals and revision suggestions, so contributing requires a free GitHub
  account and nothing else.
- **Automated quality control**: every pull request validates entry front
  matter against the schema and controlled taxonomy
  (`scripts/validate_entries.py`) and confirms the site builds.
- **An editorial operating manual** (`docs/EDITORIAL_WORKFLOW.md`) and an
  annotated entry template (`docs/ARTICLE_TEMPLATE.md`).
- **Three seed entries** demonstrating the schema, awaiting stewards.

## Deploy in five minutes

1. **Create the repository.** Push this directory to a new GitHub repository
   (or click *Use this template* if you have made it one).
2. **Set two values in `_config.yml`:**
   - `repo_url`: your repository's URL (also update the one occurrence in
     `.github/ISSUE_TEMPLATE/config.yml`).
   - `baseurl`: `"/YOUR-REPO-NAME"` for a project page at
     `username.github.io/YOUR-REPO-NAME`; leave `""` for a user/organization
     page or custom domain.
3. **Enable Pages.** Repository *Settings → Pages → Source: Deploy from a
   branch → main / (root)*.
4. **Enable Discussions** (*Settings → General → Features*) so the issue
   template's contact link works.

That is the whole deployment. From then on, merging a pull request *is*
publishing.

## Run it locally

```bash
gem install bundler
bundle install
bundle exec jekyll serve
# → http://localhost:4000
```

Validate entries before pushing:

```bash
pip install pyyaml
python scripts/validate_entries.py
```

## Add an entry (the mechanical version)

1. Copy the template from `docs/ARTICLE_TEMPLATE.md` into
   `_articles/your-entry-slug.md` — the filename becomes the permanent URL.
2. Fill in the front matter. Required: `title`, `authors`,
   `first_published`, `categories` (slugs from `_data/categories.yml`),
   `abstract`.
3. Open a pull request. CI validates; an editor reviews; merge publishes.

The homepage, Contents page, entry index, search index, and RSS feed all
update automatically. There is no step where you edit a navigation file or a
list of links — the entry's front matter is the single source of truth.

## Repository map

```
_config.yml              Site identity and settings — most customization is here
_data/categories.yml     The controlled taxonomy (drives browse, validation, forms)
_articles/               One Markdown file per entry; filename = permanent URL
_layouts/                default (shell) · article (entry page) · page (static)
_includes/               header, footer, entry-card partials
assets/css/main.css      The whole design system, tokens at the top
assets/js/search.js      Dependency-free client-side search
search.json              Build-time search index (Liquid-generated)
index.html               Homepage
contents.html            Live table of contents by topic area
entries.html             Alphabetical index
search.html              Search results page
about.md · propose.md    Static pages
docs/                    Entry template and editorial workflow manual
scripts/                 Front matter validation (runs in CI and locally)
.github/                 Issue forms, PR template, validation workflow
```

## Growing the site over time

- **New entry** → new file in `_articles/`. Everything else is automatic.
- **Substantive revision** → edit the entry, bump `last_revised`; it
  surfaces under *Recently Revised* and the Git history preserves every
  prior version (the archive is the repository).
- **New topic area** → add it to `_data/categories.yml` and mirror it in
  the proposal form dropdown. Update your editorial roadmap (kept outside
  this repository) with the area's planned entries.
- **Renaming the whole project** → edit `title` and `tagline` in
  `_config.yml`; the header, masthead, footer, citations, and feeds all
  follow.
- **If search outgrows the simple index** (thousands of entries) → swap in
  [Pagefind](https://pagefind.app/) or Lunr.js; `search.json` already
  contains everything either needs.

## Licensing

Entries: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
Site code: MIT (see `LICENSE`).

## Contributing

Start with [CONTRIBUTING.md](CONTRIBUTING.md) — and if you see a gap in
our published entries, consider it your invitation.
