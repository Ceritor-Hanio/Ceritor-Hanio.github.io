---
title: CADC Multi-UAV Cooperative Exploration and Mapping
slug: cadc-multi-uav-exploration
summary: Integrated exploration, local trajectory planning, and flight control in Gazebo to demonstrate cooperative exploration and mapping with three simulated UAVs.
catalog_id: P001
project_group: competitions
project_group_label: Competitions
period: "2026.10"
role: System architecture, component selection, and integration
status: Simulation demo completed
recognition: 2026 CADC · Science and Technology Innovation Evaluation · Third Prize
stack: [ROS Noetic, Gazebo, RACER, EGO-Planner, PX4/MAVROS]
comments: false
---

## Background and Scope

Built for the 2026 CADC Science and Technology Innovation Evaluation, this project focuses on autonomous multi-UAV cooperative exploration and mapping in unknown 3D simulation environments.

## Architecture and Implementation

The stack runs on ROS Noetic and Gazebo, connecting high-level exploration with local trajectory generation and flight control.

- RACER handles frontier allocation, multi-UAV task partitioning, and map chunk sharing.
- EGO-Planner generates collision-free local trajectories over the incrementally updated obstacle map.
- PX4/MAVROS bridges control setpoints and odometry, while Gazebo ground truth supports trajectory inspection and simulation evaluation.

## My Contributions

- Defined the overall system architecture, selected open-source components, and aligned ROS topics and coordinate frames across modules.
- Integrated the three-UAV pipeline in Gazebo with AI-assisted implementation and debugging, verifying coordinated trajectories and map chunk sharing.
- Diagnosed and resolved integration issues involving simulation clock synchronization, exploration boundary limits, and memory usage during extended runs.

## Results and Scope Boundaries

- Demonstrated three-UAV cooperative exploration and mapping in Gazebo and received Third Prize in the 2026 CADC Science and Technology Innovation Evaluation.
- Validation is limited to Gazebo simulation with no physical flight tests conducted.
- Exploration and local planning rely on integrated open-source components, with odometry from PX4/MAVROS and ground truth from Gazebo; deployment requires manual environment setup.
