---
title: Qwen Multi-Turn Tool-Calling Post-Training (Wordle)
slug: qwen-wordle-posttrain
summary: LoRA SFT and GRPO post-training experiments on Qwen3-0.6B in a multi-turn Wordle `guess(word)` tool-calling environment, evaluated across four model variants on a 120-word held-out test set.
catalog_id: P020
project_group: personal
project_group_label: Personal Projects
period: "2026.12"
role: Experiment setup, post-training runs, and held-out evaluation (with AI-assisted coding)
status: Held-out evaluation completed
stack: [Python, PyTorch, Qwen3, LoRA, GRPO]
tags: [LLM Post-Training, Prototype]
comments: false
---

## Background and Scope

Built as a verifiable multi-turn testbed to run end-to-end LoRA SFT and GRPO post-training on a compact model (`Qwen3-0.6B`), focusing on `guess(word)` tool-protocol learning and how reward design behaves on a held-out word split.

## Experimental Setup

- **Model and training**: Started from `Qwen3-0.6B` with LoRA SFT, followed by 30 steps of GRPO for variants C and D.
- **Task and split**: Multi-turn Wordle interaction via `guess(word)` tool calls over a `240 / 40 / 120` train/validation/test word split.
- **Four evaluated variants**:
  - **A (Base)**: Untrained base model.
  - **B (SFT)**: LoRA supervised fine-tuning.
  - **C (SFT + GRPO outcome reward)**: 30 steps of GRPO using outcome reward.
  - **D (SFT + GRPO with invalid/repeat penalty)**: 30 steps of GRPO adding penalties for invalid or repeated guesses.

## Held-Out Evaluation Results

Wins on the 120-word held-out test set:

| Variant | Configuration | Held-Out Wins (out of 120) |
| --- | --- | --- |
| A | Base model | 0 |
| B | LoRA SFT | 3 |
| C | SFT + GRPO (outcome reward, 30 steps) | 3 |
| D | SFT + GRPO (with invalid/repeat penalty, 30 steps) | 0 |

- SFT enabled valid multi-turn tool protocol execution and yielded 3 held-out wins, which 30-step outcome-reward GRPO (C) maintained.
- Variant D dropped to 0 held-out wins after adding invalid and repeat penalties, illustrating a process-reward degradation case under short GRPO runs.

## Scope Boundaries

- Framed as a tool-protocol learning and held-out evaluation prototype rather than a win-rate improvement claim.
- Implementation involved AI-assisted coding; reported splits, step counts, and held-out win counts reflect the recorded evaluation runs.
