---
title: Projects
slug: projects
layout: projects
comments: false
menu:
    main:
        name: Projects
        weight: 3
        params:
            icon: tag
projects_navigation_label: Project categories
project_groups:
    - id: competitions
      title: Competitions
      projects:
          - title: CADC Multi-UAV Cooperative Exploration and Mapping
            icon: categories
            description: Designed the system architecture, selected components, and integrated exploration, local planning, and flight control in Gazebo. Demonstrated cooperative exploration and mapping with three simulated UAVs.
            stack: [ROS Noetic, Gazebo, RACER, EGO-Planner, PX4/MAVROS]
            recognition: Third prize in the 2026 CADC Science and Technology Innovation Evaluation
          - title: Ketong · Classroom Behavior Detection
            icon: article
            description: Trained the YOLOv8 model and developed the AI service. The service retrieves images from MinIO, matches detections to seats, and reports flagged behavior asynchronously.
            stack: [Python, YOLOv8, MinIO]
            recognition: Team won a national third prize in the Chinese Collegiate Computing Competition
          - title: Digital Curling Strategy and Training System
            icon: categories
            description: Developed a curling policy and its training pipeline. The policy takes an 83-dimensional state and predicts speed, lateral offset, and spin. The pipeline supports behavior cloning, PPO, parallel sampling, self-play, and rule-based opponents.
            stack: [Python, PyTorch, BC, PPO]
            recognition: National third prize in the digital curling event at the 2026 National Collegiate Curling AI Challenge
          - title: CADC Simulated Search and Rescue · Vision and Arm Control
            icon: categories
            description: Built the ground-station vision and arm-control workflow. After the operator selects a YOLO detection, the ground station sends its coordinates over serial to an Arduino that controls a three-degree-of-freedom arm for pick-and-place.
            stack: [Python, YOLO, C, Arduino]
            recognition: Team won first prize in the simulated search and rescue event at CADC 2025
    - id: robotics
      title: Robotics Engineering
      projects:
          - title: SO101 Tabletop Golf · Club Grasping and Putting
            icon: categories
            description: Collected 100 putting demonstrations with two cameras, trained an ACT policy using LeRobot, and deployed it on a physical SO101 arm. A trial counted as successful when the ball went into the hole.
            stack: [SO101, LeRobot, ACT, Dual cameras]
    - id: personal
      title: Personal Projects
      projects:
          - title: Online English Speech Assessment
            icon: messages
            description: Built a full-stack web app that uses the iFlytek API to assess users' spoken English in real time.
            stack: [Go, Nginx, WebSocket]
          - title: Personal Blog
            icon: home
            description: Built a Hugo site on GitHub Pages with Markdown publishing, syntax highlighting, and a dark mode.
            stack: [Hugo, Go, GitHub Pages]
            repository: https://github.com/Ceritor-Hanio/Ceritor-Hanio.github.io
            repository_label: View source
---
