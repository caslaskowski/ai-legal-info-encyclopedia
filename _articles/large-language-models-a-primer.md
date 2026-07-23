---
title: "Large Language Models: A Primer for Legal Information Professionals"
authors:
  - name: "The Editorial Board"
    affiliation: "Seed entry — steward wanted"
first_published: 2026-05-15
last_revised: 2026-07-01
categories: [foundations]
keywords: [large language models, machine learning, tokens, training, retrieval-augmented generation, evaluation]
abstract: >
  You do not need to be a computer scientist to evaluate claims about large
  language models — but you do need a working vocabulary. This entry defines
  the core concepts (tokens, training, fine-tuning, context windows,
  retrieval-augmented generation) in plain language, explains what these
  systems are and are not doing when they answer a legal question, and
  equips the reader to ask better questions of vendors, faculty, and their
  own institutions.
related_entries: [hallucination-and-verification-in-legal-ai, algorithmic-bias-in-legal-data]
status: published
review: "editor-reviewed"
---

*This is a seed entry, published by the editors to demonstrate the encyclopedia's structure — including how substantive revisions are dated and logged. It awaits a steward. [Claim it.]({{ site.repo_url }}/issues/new?template=article-proposal.yml)*

## What a Language Model Is

A large language model (LLM) is a statistical system trained to predict the next token — a token being a word or word-fragment — given everything that came before it. Trained on enormous text corpora, these systems become startlingly good at producing fluent, contextually appropriate language. Everything an LLM does, from summarizing a case to drafting an email, is an application of that single capability: continued prediction of plausible text.

Do not skip past that definition; nearly every capability and every failure follows from it. The fluency is real. The model's grasp of *your jurisdiction's current law* is a byproduct of prediction, not a lookup in an authoritative source — unless a retrieval system has been added, which is the next section's subject.

## The Vocabulary You Actually Need

- **Training** is the process of adjusting a model's parameters against a corpus. What was in the corpus — and what was not — shapes everything downstream.
- **Fine-tuning** further trains a general model on specialized material (say, legal documents) to shift its behavior.
- **The context window** is the model's working memory: the amount of text it can consider at once. Documents beyond the window are simply not seen.
- **Retrieval-augmented generation (RAG)** bolts a search step onto generation: the system first retrieves documents from a maintained corpus, then generates an answer grounded in them. RAG reduces fabrication; it does not eliminate it, and it inherits every limitation of the underlying search.
- **Evaluation and benchmarks** are how capability claims get tested. When a vendor cites a benchmark, the questions to ask are: measured on what tasks, against what corpus, by whom, and does it resemble your patrons' actual questions?

## A Note on Tool Selection

You could use a hammer to drive in a bolt, but a wrench will do the job better. The same discipline applies here: an LLM is one tool in the legal information toolbox, superb for drafting, summarizing, and reformulating, and the wrong instrument for tasks that demand guaranteed completeness — a conflicts check, a comprehensive statutory survey — unless paired with systems built for those guarantees. Matching the tool to the task is not resistance to technology. It is competence with it.

## What This Means for Our Work

The professionals best positioned to evaluate these systems are the ones who understand both the information and the people seeking it. That is us. A working technical vocabulary converts our field from an audience for vendor claims into a reviewer of them — and reviewing claims is, after all, what we have always done.

## Bibliography

*A steward's first task. Strong starting points: accessible technical explainers from university AI labs, the empirical literature on legal-domain evaluation of LLMs, and practitioner-facing primers from the law library community.*
