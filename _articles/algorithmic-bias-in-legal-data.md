---
title: "Algorithmic Bias in Legal Data"
authors:
  - name: "The Editorial Board"
    affiliation: "Seed entry — steward wanted"
first_published: 2026-06-01
last_revised: 2026-06-01
categories: [data, ethics-equity-impact]
keywords: [algorithmic bias, training data, legal data, equity, data feminism, risk assessment]
abstract: >
  Data is not neutral. Legal data — court records, dockets, published
  opinions, enforcement statistics — encodes the decisions, priorities, and
  blind spots of the institutions that produced it. When AI systems learn
  from that data, they learn its omissions and inequities along with its
  law. This entry explains how bias enters legal datasets, why "the data
  made me do it" is not a defense, and what legal information professionals
  can do at each stage of the data pipeline.
related_entries: [hallucination-and-verification-in-legal-ai, large-language-models-a-primer]
status: published
review: "editor-reviewed"
---

*This is a seed entry, published by the editors to demonstrate the encyclopedia's structure and to hold the topic's place in the contents. It awaits a steward. [Claim it.]({{ site.repo_url }}/issues/new?template=article-proposal.yml)*

## The Snowplow Problem

Consider a story about snow. When officials in Karlskoga, Sweden, examined their snow-clearing schedule, they found it prioritized major roads before sidewalks and paths — a policy that seemed neutral until someone asked who used which routes. Men disproportionately commuted by car on major roads; women disproportionately walked, often with children, on the paths cleared last. Injury data bore out the disparity. The schedule was not written to disadvantage anyone. It simply encoded assumptions about whose movement counted, and the data used to evaluate it had been collected around those same assumptions.

Legal data has snowplow problems everywhere. Published opinions overrepresent appealed cases and wealthy litigants who can afford appeals. Arrest data measures policing patterns at least as much as it measures crime. Docket data omits the disputes that never became cases because the would-be plaintiff could not afford a lawyer. A model trained on any of these learns the plowing schedule, not the snow.

## How Bias Enters the Pipeline

Bias is not a single defect to be patched; it enters at every stage:

- **Collection.** What gets recorded, digitized, and made machine-readable — and what stays in paper, in sealed files, or in no file at all.
- **Labeling.** Human annotators encode judgment calls; historical labels (charge severity, "risk," outcome codes) carry historical inequities forward as ground truth.
- **Representation.** Groups underrepresented in the data become groups the model performs worst for — often the same communities underserved by the legal system itself.
- **Feedback.** Deployed systems shape the future data they are evaluated on. A tool that directs enforcement attention to a neighborhood generates the very arrest data that later "confirms" its prediction. The loop is vicious precisely because each cycle looks like validation.

## Why Good Intentions Are Not a Defense

In most of these systems, no one intended harm. But intent is the wrong question. Once the mechanisms of data bias are documented — and they are now abundantly documented — continuing to build and buy as if data were neutral is a choice. "I did not know" was once an explanation; it is no longer an excuse. The professional standard our field should adopt is straightforward: those who select, license, describe, and deploy legal data are responsible for asking who is in it, who is missing from it, and who bears the cost of the difference.

## What Legal Information Professionals Can Do

We are not bystanders to this pipeline; we are stationed along its entire length. Practical interventions include: documenting provenance and known gaps when describing datasets; asking vendors pointed questions about training data sources and evaluation across subpopulations; teaching patrons and students to interrogate outputs rather than accept them; and bringing impacted communities into design conversations rather than speaking for them. None of this requires a statistics degree. It requires the professional habit our field already has — asking where information comes from — applied without exception to data.

## Bibliography

*A steward's first task. Foundational reading includes the data feminism and design justice literatures, empirical studies of representation gaps in published legal corpora, and the documented record of risk-assessment tools in criminal legal systems.*
