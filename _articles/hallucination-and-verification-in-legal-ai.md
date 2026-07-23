---
title: "Hallucination and Verification in Legal AI"
authors:
  - name: "The Editorial Board"
    affiliation: "Seed entry — steward wanted"
first_published: 2026-06-01
last_revised: 2026-06-01
categories: [foundations, legal-information-systems]
keywords: [hallucination, generative AI, verification, legal research, citation checking]
abstract: >
  Generative AI systems produce fluent, confident text — including fluent,
  confident text that is false. This entry explains why large language models
  fabricate cases, quotations, and holdings; surveys what the research tells
  us about hallucination rates in general-purpose and legal-specific tools;
  and sets out verification practices that legal information professionals
  can teach and institutionalize. The technology's fluency is precisely what
  makes verification a professional obligation rather than an optional skill.
related_entries: [algorithmic-bias-in-legal-data, large-language-models-a-primer]
status: published
review: "editor-reviewed"
---

*This is a seed entry, published by the editors to demonstrate the encyclopedia's structure and to hold the topic's place in the contents. It awaits a steward: an author who will expand, source, and maintain it. [Claim it.]({{ site.repo_url }}/issues/new?template=article-proposal.yml)*

## Why Models Fabricate

A large language model does not retrieve facts; it predicts text. When prompted for a case supporting a proposition, the model generates a citation that is *statistically plausible* — a believable reporter, a believable party name, a believable pinpoint cite — whether or not any such case exists. The system has no internal distinction between remembering and inventing. Researchers call these fabrications "hallucinations," though some scholars prefer "confabulation," borrowed from psychology, because the system is not perceiving something false so much as constructing a fluent account with no regard for truth.

This matters for legal information in a specific way: our field's unit of trust is the citation. A discipline built on verifiable authority has adopted tools that generate unverifiable authority in the same format, at speed, with total confidence.

## What the Research Shows

Empirical work has consistently found that general-purpose chatbots hallucinate at high rates on legal questions, with fabrication especially common for citations, quotations, and characterizations of holdings. Studies of legal-specific research tools that use retrieval-augmented generation have found substantially lower — but not zero — hallucination rates, including errors where a real case is cited for a proposition it does not support. That second failure mode deserves emphasis: a citation that *exists* but does not *stand for the claim* is harder to catch than an invented one, and checking for existence alone will not catch it.

The professional consequences are no longer hypothetical. Courts have sanctioned attorneys for filing briefs containing fabricated authorities, and judicial standing orders now routinely require disclosure or certification of AI use in filings.

## Verification as Professional Practice

Verification cannot be an afterthought bolted onto AI-assisted research; it must be designed into the workflow. Practices worth teaching and institutionalizing include:

- **Existence checking.** Every generated citation is confirmed in an authoritative source before use. Nonexistence is the easy failure to catch — so catch it every time.
- **Proposition checking.** The cited source is read, and it actually supports the stated proposition. This is ordinary research hygiene; generative tools make it newly non-negotiable.
- **Currency checking.** The authority is validated through a citator. A hallucination-free citation to overruled law is still a failure.
- **Provenance awareness.** Users understand whether a tool generates from its training data alone or retrieves from a maintained corpus, because the two fail differently.

Law librarians are the natural teachers of these practices. We have taught citation verification for as long as there have been citators; the tools changed, the obligation did not.

## Open Questions

How should hallucination rates be measured and disclosed by vendors, and who audits the audits? Should verification competence be an explicit component of the duty of technological competence? What does verification look like for self-represented litigants using free tools, who have neither citators nor training? These questions are live, and this entry will be revised as the field answers them.

## Bibliography

*A steward's first task: build this bibliography properly. Key starting points include the empirical hallucination studies from academic AI-and-law research groups, court sanction orders involving fabricated citations, and bar association guidance on generative AI competence.*
