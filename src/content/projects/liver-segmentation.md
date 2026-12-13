---
title: 'Liver CT Segmentation with a U-Net'
short: 'Medical image segmentation (U-Net)'
summary: 'Pixel-wise segmentation of liver CT slices with a compact U-Net trained from scratch, using a patient-level data split and radiological intensity windowing.'
period: '2026'
status: completed
order: 13
themes: ['learning']
methods: ['U-Net', 'Medical imaging', 'TensorFlow/Keras']
links:
  - { label: 'Code on GitHub', href: 'https://github.com/AyselRahimli/medical-image-segmentation-unet' }
cover:
  src: '../../assets/projects/unet/unet_prediction_vs_truth.png'
  alt: 'Three panels: an abdominal CT slice, the ground-truth mask, and the predicted mask covering the liver.'
---

CT volumes from a public liver-tumour dataset (LiTS-derived) were split **by patient** (45 training, 6 test volumes), so that slices from the same person never appear on both sides of the split, a common source of inflated results in medical imaging. Slices were converted with liver-specific intensity (Hounsfield-unit) windows into three-channel images, adapting public preprocessing code. A compact two-level U-Net with skip connections was trained from scratch, and a frozen ResNet50 encoder–decoder was also tried.

**Result and caveat.** The U-Net reached 98.8% pixel accuracy on 233 held-out test slices. Pixel accuracy is dominated by background, however, and because liver and tumour labels were merged into a single foreground class, the model effectively segments the liver region rather than tumours. Overlap metrics (Dice, IoU) and separate tumour labels are the clear next steps.
