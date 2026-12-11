---
title: CADC Simulated Search and Rescue · Vision and Arm Control
slug: cadc-simulated-rescue
summary: Ground-station YOLO target detection and Arduino serial control for a 3-DOF robotic arm in the 2025 CADC Simulated Search and Rescue event.
catalog_id: P002
project_group: competitions
project_group_label: Competitions
period: "2025.10"
role: Ground-station vision and robotic arm control
status: Competition submission completed
recognition: 2025 CADC · Simulated Search and Rescue · First Prize (Team)
stack: [Python, YOLO, C, Arduino, Serial]
comments: false
---

## Background and Scope

Built for the 2025 CADC Simulated Search and Rescue event, this subsystem detects target objects such as Rubik's cubes and billiard balls from the ground station and drives a robotic arm to pick and place them.

## Architecture and Implementation

The pipeline links a Python ground-station vision interface to an Arduino-based 3-DOF arm controller over serial communication.

- The ground station runs a YOLO detector to locate Rubik's cubes and billiard balls and extract their image coordinates.
- An operator reviews the detections and selects the target, triggering a serial transmission of coordinates to the Arduino.
- Firmware written in C on the Arduino converts the incoming coordinates into joint poses for the 3-DOF arm to execute pick-and-place motions.

## My Contributions

- Integrated YOLO object detection and coordinate extraction on the ground station.
- Implemented the serial protocol and coordinate-to-pose conversion firmware on Arduino for 3-DOF arm control.
- Completed end-to-end integration and calibration across detection, operator selection, and physical pick-and-place.

## Results and Scope Boundaries

- The team won First Prize in the 2025 CADC Simulated Search and Rescue event.
- Target selection operates with an operator in the loop to verify objects before actuation.
- This project is separate from the 2026 CADC Multi-UAV Cooperative Exploration and Mapping project (P001).
