---
title: 'How models learn, and how they could forget'
question: 'What exactly does training put into a model, and can it be taken out again verifiably?'
summary: 'Re-implementing a GPT-style model from first principles, and theoretical work on machine unlearning under adversarial conditions.'
order: 3
maturity: emerging
projects: ['llm-from-scratch', 'machine-unlearning']
---

### The problem
We deploy models whose behaviour we understand mostly from the outside. Questions about privacy, data deletion and poisoning all depend on understanding how specific training data shapes a model, and whether that influence can be removed.

### What I have investigated
I re-implemented a GPT-2-style model in PyTorch, covering tokenisation, causal attention, pretraining, loading released weights, classification and instruction fine-tuning, and LoRA, to understand these mechanisms at the level of tensors. Building on this, I have started theoretical work on machine unlearning in security settings, where the deletion request itself may come from an adversary.

### Methods
From-scratch implementation in PyTorch; parameter-efficient fine-tuning; LLM-as-judge evaluation; adversarial threat modelling.

### Status
This theme is earlier-stage than the others. The unlearning work is ongoing and has no results yet.

### Open questions
How can we verify that a model has forgotten something? Can unlearning requests be weaponised, for example to degrade a model or to reveal what was removed? Small, fully transparent models may be the right testbed for these questions.
