# Contributing

This encyclopedia only works if the profession writes it. Here is how to
help, sorted by how much time you have.

## Five minutes: report something

Spot an error, a dead link, or an entry the field has outgrown? File an
[Entry Revision suggestion](../../issues/new?template=entry-revision.yml).
Reporting is a real contribution — a living reference stays alive because
readers refuse to let it go stale.

## An afternoon: review

Editors periodically call for peer reviewers in
[Discussions](../../discussions). If you have subject expertise, raise your
hand. Reviews are confidential; reviewers are thanked publicly (with consent)
once a year.

## A season: write an entry

1. Browse the [published entries](/entries/) and find the gap your
   expertise fills — the editors also keep a roadmap of committed topics
   and will match your proposal against it.
2. Submit an [Article Proposal](../../issues/new?template=article-proposal.yml).
   The form takes fifteen minutes; practitioner experience counts as
   qualification.
3. On acceptance, draft using the [entry template](docs/ARTICLE_TEMPLATE.md).
4. Submit as a pull request — or email your draft and an editor will handle
   the Git side. We refuse to let version control be a gatekeeper.

The full lifecycle, including review standards and conflict-of-interest
rules, is in [docs/EDITORIAL_WORKFLOW.md](docs/EDITORIAL_WORKFLOW.md).

## Ongoing: improve the infrastructure

The site itself — templates, search, styles, workflows — takes pull requests
too. For anything larger than a fix, open a discussion first so we can think
it through together. Two firm constraints:

- **Stable URLs are a promise.** Nothing may break an existing entry
  permalink. If a URL must change, a redirect ships in the same PR.
- **GitHub Pages compatibility.** The site must build on stock GitHub Pages
  (see the `github-pages` gem pin in the Gemfile). No plugins outside the
  [supported list](https://pages.github.com/versions/).

## House style, in one paragraph

Write for the intelligent non-specialist. Define terms of art on first use.
Take positions; qualify them with real limitations, not throat-clearing.
Pair every capability with its constraints. And always return to the people
the technology touches — patrons, students, self-represented litigants,
marginalized communities — because that is the entire point of studying it.

## Licensing

By contributing an entry you agree to license it under
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Code
contributions are MIT-licensed. You keep your copyright; the license is how
your work travels.

## Conduct

Be the colleague you would want reviewing your own draft: generous, direct,
and kind. Editors will remove contributors who cannot manage that.
