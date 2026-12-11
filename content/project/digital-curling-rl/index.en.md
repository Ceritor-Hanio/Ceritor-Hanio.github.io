---
title: Digital Curling Strategy and Training System
slug: digital-curling-rl
summary: A Python/PyTorch policy learning and match system for digital curling featuring 83-dimensional state encoding, behavior cloning, PPO, and multi-process sampling.
catalog_id: P005
project_group: competitions
project_group_label: Competitions
period: "2026"
role: Sole developer of policy network and training pipeline
status: Competition entry completed; ongoing experiments
recognition: 2026 National Collegiate Curling AI Challenge · Digital Curling · National Third Prize
stack: [Python, PyTorch, BC, PPO, TCP]
comments: false
---

## Background and Scope

Created for the 2026 National Collegiate Curling AI Challenge (Digital Curling track), this project builds an end-to-end continuous-action policy and training pipeline capable of real-time shot selection over the match protocol.

## Architecture and Implementation

The entire codebase is written from scratch in Python and PyTorch, covering state representation, policy modeling, parallel rollouts, and match communication.

- Each board state is encoded as an 83-dimensional vector combining 5 features per stone across 16 stones with round number, score, and stone index.
- A `DualHeadActorCritic` network outputs three continuous action parameters (speed, lateral offset, and spin) alongside value estimates.
- Training starts with behavior cloning (BC) pretraining followed by PPO updates; multi-process workers communicate with the curling simulator over TCP and train against both self-play checkpoints and rule-based opponents.

## My Contributions

- Designed the 83-dimensional state encoder, continuous action parameterization, and `DualHeadActorCritic` architecture.
- Implemented the BC pretraining pipeline, PPO learner, multi-process rollout workers, and TCP match client.
- Integrated self-play and rule-opponent training loops and delivered the competition submission.

## Results and Scope Boundaries

- Won National Third Prize in the Digital Curling track of the 2026 National Collegiate Curling AI Challenge.
- Post-competition experiments are tracked separately from the submitted competition version.
- This summary documents the verified pipeline and competition result without claiming settled Elo gains or a solved sparse-reward formulation.
