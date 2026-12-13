---
title: 'Aircraft Damage Classification and Captioning'
short: 'Aircraft damage classification (VGG16 + BLIP)'
summary: 'Transfer learning with VGG16 to classify aircraft surface damage as dents or cracks, combined with BLIP to generate natural-language descriptions of the damage.'
period: '2026'
status: completed
order: 15
context: 'IBM Skills Network course final project'
themes: ['learning']
methods: ['Transfer learning', 'VGG16', 'Vision-language models']
links:
  - { label: 'Code on GitHub', href: 'https://github.com/AyselRahimli/Aircraft_Damage_Classification' }
---

A frozen ImageNet-pretrained VGG16 backbone with a small dense head classifies aircraft damage images as *dent* or *crack*. A pretrained BLIP vision-language model, wrapped as a custom Keras layer, produces captions and short descriptions of each image. The project, a guided course capstone, combines a discriminative and a generative model on the same input.
