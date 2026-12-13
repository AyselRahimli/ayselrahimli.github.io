---
title: 'Machine Unlearning under Adversarial Conditions'
short: 'Machine unlearning for security'
summary: 'Theoretical research on whether, and how verifiably, a trained model can be made to forget specific data when an adversary may exploit the forgetting process itself.'
period: '2026 – present'
status: ongoing
order: 10
context: 'SOCAR Tech, Security Research & Engineering'
themes: ['learning']
methods: ['Machine unlearning', 'Adversarial ML', 'Theory']
---

Machine unlearning aims to remove the influence of specific training data from a model without retraining it from scratch, for example to honour a deletion request or to remove poisoned examples. In a security setting, unlearning is itself an attack surface. An adversary might request deletions designed to degrade a model, or try to infer *what* was removed by comparing a model before and after.

This work is at a theoretical stage, with experimental work ongoing. It asks what guarantees an unlearning procedure can offer when the party requesting deletion may be adversarial, and how one would *verify* that forgetting actually happened.

No results are reported yet.
