---
title: Generated Image Forensics · Comparing Rationales for the Same Image
slug: generated-image-forensics-rationales
summary: Controlled rationale-comparison, image-rationale swap, and layer-24 activation patching experiments on a frozen FakeVLM to study how rationale text affects forensic judgments.
catalog_id: P007
project_group: research
project_group_label: Research
period: "2026.11–12"
role: Experimental design, evaluation, and documentation
status: Exploratory research
stack: [Image Forensics, Multimodal Evaluation, FakeVLM, Activation Patching]
comments: false
---

## Background and Scope

Multimodal forensic models frequently pair real-or-fake verdicts with natural-language rationales. This study examines how varying the rationale text for the exact same input image shifts verdicts and internal representations inside a frozen FakeVLM.

## Experimental Design

Three controlled experiments (Exp 28–30) were conducted on a frozen FakeVLM backbone.

- **Exp 28 (Rationale style comparison)**: Starting from a pilot and scaling to a 336-item two-sentence follow-up, comparing explicit anomaly assertions against neutral check prompts under matched token counts.
- **Exp 29 (Image-rationale match swap)**: Swapping rationales across 4 bidirectional image pairs to test whether predictions follow the image or the swapped rationale text.
- **Exp 30 (Layer-wise readout and activation patching)**: Running layer-wise readouts and layer-24 activation patching across 4 development pairs and 3 held-out pairs to localize where rationale-driven shifts emerge.

## My Contributions

- Designed the controlled protocols, token-length matching, and bidirectional pairing schemes.
- Implemented and ran inference, swap, and activation-patching evaluations on frozen FakeVLM, maintaining experiment logs and study notes.

## Results and Scope Boundaries

- Produced structured prediction logs and design notes to guide subsequent research framing.
- Prediction counts measure verdict shifts rather than classification accuracy; visual checks on the dev and held-out pairs were AI-assisted with zero independent human verification.
- This is an exploratory study with no publication or detector accuracy improvement claimed.
