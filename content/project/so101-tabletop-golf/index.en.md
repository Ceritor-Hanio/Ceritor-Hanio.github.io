---
title: SO101 Tabletop Golf · Club Grasping and Putting
slug: so101-tabletop-golf
summary: Tropic of Cancer Hackathon entry training an ACT policy in LeRobot from 100 dual-camera demonstrations and deploying it on a physical SO101 arm.
catalog_id: P003
project_group: competitions
project_group_label: Competitions
period: "2026.02"
role: Data collection, ACT training, and physical deployment
status: Hackathon completed
stack: [SO101, LeRobot, ACT, Dual cameras]
repository: https://github.com/bluchencierey-blip/CS-fishing-Lerobot
repository_label: View repository
comments: false
---

## Background and Scope

Built during the Tropic of Cancer Hackathon (北回归线黑客松), this project aimed to teach a desktop SO101 robotic arm to grasp a miniature club and putt a golf ball into a tabletop hole.

## Architecture and Implementation

The workflow combines dual-camera teleoperation recording with imitation learning in LeRobot.

- Collected 100 full putting demonstrations using two cameras synchronized with joint state readings.
- Trained an ACT (Action Chunking with Transformers) policy in LeRobot to map dual-view observations and proprioception to action chunks.
- Deployed the trained policy onto the physical SO101 arm for closed-loop execution, evaluating each trial by whether the ball entered the hole.

## My Contributions

- Set up the dual-camera recording rig and collected 100 putting demonstrations.
- Configured and trained the ACT policy in LeRobot and deployed it onto the physical SO101 arm.
- Iterated on hardware execution and evaluation trials during the hackathon.

## Results and Scope Boundaries

- Completed the end-to-end pipeline from demonstration collection to physical SO101 putting within the hackathon and published the team repository.
- Trials were judged on-site by whether the ball went into the hole without a formal logged evaluation sheet, so no formal success-rate percentage is claimed.
- SmolVLA configurations present in the team repository are outside my personal fine-tuning work, and this hackathon entry is separate from the later LeRobot source review (P008).
