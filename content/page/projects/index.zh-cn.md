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
projects_filter_label: 按标签筛选个人项目
projects_filter_all_label: 全部
project_groups:
    - id: competitions
      title: 竞赛
      projects:
          - title: CADC 多无人机协同探索与建图
            catalog_id: P001
            detail: cadc-multi-uav-exploration
            icon: categories
            description: 负责整体架构、组件选型和系统集成。在 Gazebo 中串联探索、局部规划和飞控组件，演示三架无人机的协同探索与建图。
            stack: [ROS Noetic, Gazebo, RACER, EGO-Planner, PX4/MAVROS]
            recognition: 2026 年 CADC · 科技创新评比 · 三等奖
          - title: 课瞳 · 课堂异常行为检测
            catalog_id: P004
            detail: ketong-classroom-anomaly-detection
            icon: article
            description: 负责 YOLOv8 模型训练和 AI 服务开发。服务从 MinIO 读取图片进行推理，将检测结果匹配到座位并异步上报异常。
            stack: [Python, YOLOv8, MinIO]
            recognition: 2026 年中国大学生计算机设计大赛 · 全国三等奖（团队）
          - title: 数字冰壶策略学习与对战系统
            catalog_id: P005
            detail: digital-curling-rl
            icon: categories
            description: 开发数字冰壶的策略与训练程序，将场上信息编码为 83 维状态，输出速度、水平偏移和旋转参数。实现行为克隆预训练、PPO 和多进程采样，支持自对弈与规则对手训练。
            stack: [Python, PyTorch, BC, PPO]
            recognition: 2026 年全国大学生冰壶人工智能挑战赛 · 数字冰壶项目 · 全国三等奖
          - title: CADC 模拟搜救 · 视觉与机械臂控制
            catalog_id: P002
            detail: cadc-simulated-rescue
            icon: categories
            description: 负责地面站视觉识别和机械臂控制。操作员从 YOLO 识别结果中选定目标后，地面站通过串口发送坐标，由 Arduino 控制三自由度机械臂抓取和放置。
            stack: [Python, YOLO, C, Arduino]
            recognition: 2025 年 CADC · 模拟搜救赛项 · 一等奖（团队）
          - title: SO101 桌上高尔夫 · 球杆抓取与击球
            catalog_id: P003
            detail: so101-tabletop-golf
            icon: categories
            description: 北回归线黑客松参赛项目。使用双相机采集 100 条击球演示，在 LeRobot 上训练 ACT 策略并部署到 SO101 真机，以球是否入洞作为试跑判据。
            stack: [SO101, LeRobot, ACT, 双相机]
            repository: https://github.com/bluchencierey-blip/CS-fishing-Lerobot
            repository_label: 查看仓库
          - title: 昇腾 CANN 算子实训
            catalog_id: P006
            detail: ascend-cann-operators
            icon: categories
            description: 实训材料涵盖 GELU、GlobalAvgPool 和 QMMCustom 三道算子题，包含提交包与实验报告。
            stack: ["Ascend CANN"]
            recognition: 昇腾 CANN 算子实训 · 校内赛 · 第一名
    - id: research
      title: 研究
      projects:
          - title: 生成图像鉴伪 · 同图不同理由对照
            catalog_id: P007
            detail: generated-image-forensics-rationales
            icon: article
            description: 围绕同一张生成图像对照不同鉴伪理由，已有实验预测记录和方案整理。
            stack: ["视觉鉴伪","多模态"]
    - id: open-source
      title: 开源项目
      projects:
          - title: LeRobot 源码架构与 PR 候选分析
            catalog_id: P008
            detail: lerobot-architecture-review
            icon: article
            description: 以指定提交为基准梳理 LeRobot 源码架构，整理潜在 PR 选题和相应的核查记录。
            stack: ["LeRobot"]
          - title: WeKnora 本地开发环境
            catalog_id: P009
            detail: weknora-local-dev
            icon: article
            description: 整理 WeKnora 的本地开发环境，涵盖 Go 后端、Web 前端的启动脚本及 Docker Compose 覆盖配置。
            stack: ["WeKnora","Go","Docker Compose"]
    - id: personal
      title: 个人项目
      projects:
          - title: art_AInews · AI 新闻视频制作方案
            catalog_id: P011
            detail: art-ainews-workflow
            tags: [内容自动化]
            icon: article
            description: 设计自动化新闻视频制作流程，分别梳理素材采集、视频生成和上传环节。
            stack: ["流程设计"]
          - title: 个人博客
            detail: personal-blog
            tags: [个人站点]
            icon: home
            description: 使用 Hugo 搭建并通过 GitHub Pages 发布个人博客，支持 Markdown 写作、代码高亮和深色模式。
            stack: [Hugo, Go, GitHub Pages]
            repository: https://github.com/Ceritor-Hanio/Ceritor-Hanio.github.io
            repository_label: 查看源码
          - title: BlindTag 多人派对游戏
            catalog_id: P010
            detail: blindtag-party-game
            tags: [工程原型]
            icon: categories
            description: Unity 多人游戏原型，已有分层架构、局域网联机阶段记录和测试结果。
            stack: ["Unity","局域网联机"]
          - title: 提示词生成与打包工具
            catalog_id: P015
            detail: prompt-packaging-tool
            tags: [提示词工具, 外包]
            icon: article
            description: 包含生成系统提示词的脚本和相应的打包配置。
            stack: ["Python","LLM"]
          - title: 本地科研与企业实习看板
            catalog_id: P016
            detail: internship-dashboard
            tags: [求职工具]
            icon: article
            description: 在本地看板中分别展示科研机会、企业职位和待确认线索，并保留各条信息的来源。
            stack: ["Web","数据整理"]
          - title: 本地 AI 知识站
            catalog_id: P017
            detail: local-ai-knowledge-site
            tags: [学习工具]
            icon: article
            description: 按知识前置关系组织课程，汇集算例、题库、学习便签和核查记录。
            stack: ["Web","知识组织"]
          - title: AIGC 图像异常检测面试手册
            catalog_id: P018
            detail: aigc-anomaly-interview-guide
            tags: [学习工具]
            icon: article
            description: 离线学习站点，提供题目检索、模拟面试和本地笔记。
            stack: ["静态网站","计算机视觉"]
          - title: ROS 2 机器人数据采集与故障诊断工具
            catalog_id: P019
            detail: ros2-data-fault-tool
            tags: [机器人开发工具, 补强计划]
            icon: categories
            description: 拟用 ROS 2 和 C++ 串联机器人数据采集、质量检查和故障实验。
            stack: ["ROS 2","C++"]
          - title: Qwen 多轮工具调用后训练（Wordle）
            catalog_id: P020
            detail: qwen-wordle-posttrain
            tags: [LLM 后训练, 工程原型]
            icon: categories
            description: 在 Wordle 多轮工具调用任务上对 Qwen3-0.6B 进行 LoRA SFT 与 GRPO 后训练实验，并在 120 词留出测试集上对比四组模型表现。
            stack: ["Python","PyTorch","Qwen3","LoRA","GRPO"]
    - id: collaboration
      title: 外包
      projects:
          - title: PTE 学习平台
            catalog_id: P012
            detail: pte-study-platform
            icon: messages
            description: 面向 PTE 备考的 Web 平台，语音评测模块通过 WebSocket 对接科大讯飞接口。
            stack: ["Go","WebSocket"]
          - title: Qwen 视频敏感内容检测
            catalog_id: P013
            detail: qwen-video-moderation
            icon: article
            description: 使用 Qwen2.5-VL 接口检测视频中的敏感内容，已有接口测试和部署笔记。
            stack: ["Qwen2.5-VL"]
          - title: 在线判题平台
            catalog_id: P014
            detail: online-judge-platform
            icon: article
            description: 在线编程评测项目，涵盖 Web 前端、后端和题库。
            stack: ["Web","在线评测"]
---
