---
title: 'Semantic Book Recommendation with Zero-Shot Classification'
short: 'Semantic book recommender'
summary: 'A content-based recommender that retrieves books by meaning, fills in missing genre labels with zero-shot classification and ranks results by emotional tone.'
period: '2026'
status: completed
order: 14
context: 'Built by following the freeCodeCamp “semantic book recommender with LLMs” tutorial, with local embeddings substituted for a paid API'
themes: ['learning']
methods: ['Sentence embeddings', 'Vector search', 'Zero-shot classification', 'Gradio']
links:
  - { label: 'Code on GitHub', href: 'https://github.com/AyselRahimli/Semantic_Book_Recommender' }
---

About 5,200 book descriptions are embedded with a local sentence-transformer model (MiniLM) and stored in a Chroma vector database, so a query such as “a book to teach children about nature” retrieves books by meaning rather than keywords. Genre labels missing for about 1,450 books were filled in by a zero-shot classifier (BART-MNLI), which reached **77.8% accuracy** on 600 held-out labelled books. Sentence-level emotion scores allow results to be re-ranked by tone.
