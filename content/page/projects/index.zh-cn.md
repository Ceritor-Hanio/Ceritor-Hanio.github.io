---
title: 项目
slug: projects
layout: projects
comments: false
menu:
    main:
        name: Projects
        weight: 3
        params:
            icon: tag
projects_navigation_label: 项目分类
project_groups:
    - id: competitions
      title: 竞赛
      projects:
          - title: CADC 多无人机协同探索与建图
            icon: categories
            description: 负责整体架构、组件选型和系统集成。在 Gazebo 中串联探索、局部规划和飞控组件，演示三架无人机的协同探索与建图。
            stack: [ROS Noetic, Gazebo, RACER, EGO-Planner, PX4/MAVROS]
            recognition: 2026 年 CADC 科技创新评比三等奖
          - title: 课瞳 · 课堂异常行为检测
            icon: article
            description: 负责 YOLOv8 模型训练和 AI 服务开发。服务从 MinIO 读取图片进行推理，将检测结果匹配到座位并异步上报异常。
            stack: [Python, YOLOv8, MinIO]
            recognition: 团队获中国大学生计算机设计大赛全国三等奖
          - title: 数字冰壶策略学习与对战系统
            icon: categories
            description: 开发数字冰壶的策略与训练程序，将场上信息编码为 83 维状态，输出速度、水平偏移和旋转参数。实现行为克隆预训练、PPO 和多进程采样，支持自对弈与规则对手训练。
            stack: [Python, PyTorch, BC, PPO]
            recognition: 2026 年全国大学生冰壶人工智能挑战赛数字冰壶项目全国三等奖
          - title: CADC 模拟搜救 · 视觉与机械臂控制
            icon: categories
            description: 负责地面站视觉识别和机械臂控制。操作员从 YOLO 识别结果中选定目标后，地面站通过串口发送坐标，由 Arduino 控制三自由度机械臂抓取和放置。
            stack: [Python, YOLO, C, Arduino]
            recognition: 团队获 2025 年 CADC 模拟搜救赛项一等奖
    - id: robotics
      title: 机器人工程
      projects:
          - title: SO101 桌上高尔夫 · 球杆抓取与击球
            icon: categories
            description: 使用双相机采集 100 条击球演示，在 LeRobot 上训练 ACT 策略并部署到 SO101 真机，以球是否入洞作为试跑判据。
            stack: [SO101, LeRobot, ACT, 双相机]
    - id: personal
      title: 个人项目
      projects:
          - title: 在线英语语音评测
            icon: messages
            description: 搭建前后端 Web 应用，接入科大讯飞 API，对用户提供的英语语音进行实时评测。
            stack: [Go, Nginx, WebSocket]
          - title: 个人博客
            icon: home
            description: 使用 Hugo 搭建并通过 GitHub Pages 发布个人博客，支持 Markdown 写作、代码高亮和深色模式。
            stack: [Hugo, Go, GitHub Pages]
            repository: https://github.com/Ceritor-Hanio/Ceritor-Hanio.github.io
            repository_label: 查看源码
---
