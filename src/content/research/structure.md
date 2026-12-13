---
title: 'Structure as an inductive bias: symmetry, geometry and graphs'
question: 'How should the known structure of a problem, such as its symmetries or connectivity, constrain what a model is allowed to learn?'
summary: 'Symmetry-preserving quantum neural networks on homogeneous spaces, and spatio-temporal graph networks over city road networks.'
order: 2
maturity: established
projects: ['geometric-qml', 'navetra']
---

### The problem
Models that ignore known structure waste data and capacity, and can become untrainable. Models that impose too much structure lose the expressivity to capture how real systems break their idealised symmetries.

### What I have investigated
In geometric quantum machine learning, I co-authored a paper (accepted at IEEE QAI 2026) showing that restricting trainable generators to the *horizontal* directions of a homogeneous space yields polynomial rather than exponential gradient decay in a free-fermion setting, and lower error under simulated noise on molecular property prediction. In Navetra, I represented a city's road network as a line graph and combined graph convolutions with a patch-based temporal transformer to forecast traffic speed on every segment.

### Methods
Lie-algebraic analysis of variational circuits, noise-bound derivation, density-matrix simulation (PennyLane/JAX); graph construction from geospatial data, graph neural networks, transformer-based sequence models.

### What I have learned so far
A structural constraint is a hypothesis about the world, and it must be tested against confounders. In our quantum experiments, circuit depth could explain part of the noise robustness, and that has to be ruled out before credit goes to the geometry.

### Open questions
When is restricting the *directions of change* a better inductive bias than restricting the *operations*? Can learned, dynamic graphs capture structure that changes over time? How do these ideas transfer between quantum and classical geometric deep learning?
