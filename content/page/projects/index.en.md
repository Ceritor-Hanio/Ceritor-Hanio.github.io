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
projects_filter_label: Filter personal projects by tag
projects_filter_all_label: All
project_groups:
    - id: competitions
      title: Competitions
      projects:
          - title: CADC Multi-UAV Cooperative Exploration and Mapping
            catalog_id: P001
            detail: cadc-multi-uav-exploration
            icon: categories
            description: Designed the system architecture, selected components, and integrated exploration, local planning, and flight control in Gazebo. Demonstrated cooperative exploration and mapping with three simulated UAVs.
            stack: [ROS Noetic, Gazebo, RACER, EGO-Planner, PX4/MAVROS]
            recognition: 2026 CADC · Science and Technology Innovation Evaluation · Third Prize
          - title: Ketong · Classroom Behavior Detection
            catalog_id: P004
            detail: ketong-classroom-anomaly-detection
            icon: article
            description: Trained the YOLOv8 model and developed the AI service. The service retrieves images from MinIO, matches detections to seats, and reports flagged behavior asynchronously.
            stack: [Python, YOLOv8, MinIO]
            recognition: 2026 Chinese Collegiate Computing Competition · National Third Prize (Team)
          - title: Digital Curling Strategy and Training System
            catalog_id: P005
            detail: digital-curling-rl
            icon: categories
            description: Developed a curling policy and its training pipeline. The policy takes an 83-dimensional state and predicts speed, lateral offset, and spin. The pipeline supports behavior cloning, PPO, parallel sampling, self-play, and rule-based opponents.
            stack: [Python, PyTorch, BC, PPO]
            recognition: 2026 National Collegiate Curling AI Challenge · Digital Curling · National Third Prize
          - title: CADC Simulated Search and Rescue · Vision and Arm Control
            catalog_id: P002
            detail: cadc-simulated-rescue
            icon: categories
            description: Built the ground-station vision and arm-control workflow. After the operator selects a YOLO detection, the ground station sends its coordinates over serial to an Arduino that controls a three-degree-of-freedom arm for pick-and-place.
            stack: [Python, YOLO, C, Arduino]
            recognition: 2025 CADC · Simulated Search and Rescue · First Prize (Team)
          - title: SO101 Tabletop Golf · Club Grasping and Putting
            catalog_id: P003
            detail: so101-tabletop-golf
            icon: categories
            description: Entered in the Tropic of Cancer Hackathon (北回归线黑客松). Collected 100 putting demonstrations with two cameras, trained an ACT policy using LeRobot, and deployed it on a physical SO101 arm. A trial counted as successful when the ball went into the hole.
            stack: [SO101, LeRobot, ACT, Dual cameras]
            repository: https://github.com/bluchencierey-blip/CS-fishing-Lerobot
            repository_label: View repository
          - title: Ascend CANN Operator Training
            catalog_id: P006
            detail: ascend-cann-operators
            icon: categories
            description: Training materials cover the GELU, GlobalAvgPool, and QMMCustom operator exercises and include submission packages and reports.
            stack: ["Ascend CANN"]
            recognition: Ascend CANN Operator Training · Campus Competition · First Place
    - id: research
      title: Research
      projects:
          - title: Generated Image Forensics · Comparing Rationales for the Same Image
            catalog_id: P007
            detail: generated-image-forensics-rationales
            icon: article
            description: Explores how different rationales support forensic judgments about the same generated image, with experiment predictions and notes on the study design.
            stack: ["Image Forensics","Multimodal Evaluation"]
    - id: open-source
      title: Open-Source Projects
      projects:
          - title: LeRobot Architecture and Potential Pull Requests
            catalog_id: P008
            detail: lerobot-architecture-review
            icon: article
            description: Reviews the LeRobot architecture at a reference commit and records potential pull request topics and the checks behind them.
            stack: ["LeRobot"]
          - title: WeKnora Local Development Environment
            catalog_id: P009
            detail: weknora-local-dev
            icon: article
            description: Documents a local WeKnora development setup with launch scripts for the Go backend and web frontend, plus Docker Compose overrides.
            stack: ["WeKnora","Go","Docker Compose"]
    - id: personal
      title: Personal Projects
      projects:
          - title: art_AInews · AI News Video Workflow Design
            catalog_id: P011
            detail: art-ainews-workflow
            tags: [Content Automation]
            icon: article
            description: Designs a workflow for automated news video production, covering source collection, video generation, and upload.
            stack: ["Workflow Design"]
          - title: Personal Blog
            detail: personal-blog
            tags: [Personal Site]
            icon: home
            description: Built a Hugo site on GitHub Pages with Markdown publishing, syntax highlighting, and a dark mode.
            stack: [Hugo, Go, GitHub Pages]
            repository: https://github.com/Ceritor-Hanio/Ceritor-Hanio.github.io
            repository_label: View source
          - title: BlindTag Multiplayer Party Game
            catalog_id: P010
            detail: blindtag-party-game
            tags: [Prototype]
            icon: categories
            description: A Unity multiplayer prototype with a layered architecture, LAN play notes, and test results.
            stack: ["Unity","LAN Multiplayer"]
          - title: Prompt Generation and Packaging Tool
            catalog_id: P015
            detail: prompt-packaging-tool
            tags: [Prompt Tools, Contract Projects]
            icon: article
            description: Contains scripts for generating system prompts and configuration for packaging the tool.
            stack: ["Python","LLM"]
          - title: Local Research and Internship Dashboard
            catalog_id: P016
            detail: internship-dashboard
            tags: [Career Tools]
            icon: article
            description: A local dashboard that lists research opportunities, industry roles, and leads awaiting confirmation, with sources for individual entries.
            stack: ["Web","Data Curation"]
          - title: Local AI Learning Site
            catalog_id: P017
            detail: local-ai-knowledge-site
            tags: [Learning Tools]
            icon: article
            description: Organizes AI lessons by prerequisite and includes worked examples, practice questions, study notes, and review records.
            stack: ["Web","Knowledge Organization"]
          - title: Interview Guide to Anomaly Detection in AI-Generated Images
            catalog_id: P018
            detail: aigc-anomaly-interview-guide
            tags: [Learning Tools]
            icon: article
            description: An offline learning site with searchable questions, mock interviews, and local notes.
            stack: ["Static Site","Computer Vision"]
          - title: ROS 2 Robot Data Collection and Fault Diagnosis Tool
            catalog_id: P019
            detail: ros2-data-fault-tool
            tags: [Robotics Tools, Planned Work]
            icon: categories
            description: A plan to connect robot data collection, quality checks, and fault experiments using ROS 2 and C++.
            stack: ["ROS 2","C++"]
          - title: Qwen Multi-Turn Tool-Calling Post-Training (Wordle)
            catalog_id: P020
            detail: qwen-wordle-posttrain
            tags: [LLM Post-Training, Prototype]
            icon: categories
            description: Ran LoRA SFT and GRPO post-training experiments on Qwen3-0.6B for multi-turn Wordle tool calling, comparing four model variants on a 120-word held-out test set.
            stack: ["Python","PyTorch","Qwen3","LoRA","GRPO"]
    - id: collaboration
      title: Contract Projects
      projects:
          - title: PTE Study Platform
            catalog_id: P012
            detail: pte-study-platform
            icon: messages
            description: A web platform for PTE preparation with a speech evaluation module that connects to iFlytek over WebSocket.
            stack: ["Go","WebSocket"]
          - title: Video Content Moderation with Qwen
            catalog_id: P013
            detail: qwen-video-moderation
            icon: article
            description: Uses the Qwen2.5-VL API to flag sensitive video content, with API testing and deployment notes.
            stack: ["Qwen2.5-VL"]
          - title: Online Judge Platform
            catalog_id: P014
            detail: online-judge-platform
            icon: article
            description: An online programming assessment project with a web frontend, backend, and problem bank.
            stack: ["Web","Online Judging"]
---
