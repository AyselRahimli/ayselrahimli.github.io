---
title: 'Calibrated Credit-Risk Modelling'
short: 'Credit-risk probability-of-default modelling'
summary: 'An end-to-end probability-of-default study comparing logistic regression with gradient-boosted trees, with probability calibration and an expected-loss decision analysis.'
period: '2025'
status: completed
order: 17
themes: ['learning']
methods: ['Credit risk', 'Calibration', 'XGBoost / LightGBM', 'Decision analysis']
links:
  - { label: 'Code on GitHub', href: 'https://github.com/AyselRahimli/abb_final_project' }
---

On a synthetic dataset of 50,000 loan applications, I compared logistic regression, random forest, XGBoost and LightGBM for predicting default. The simplest model was the strongest (ROC AUC 0.666, KS 0.239), a useful reminder that model complexity does not substitute for signal. Because risk decisions depend on probabilities rather than rankings, the work also covers Platt and isotonic calibration, and translates predictions into expected-loss bands to show how the decision threshold trades approvals against losses.

Data are synthetic, so the figures describe the modelling workflow, not a real portfolio.
