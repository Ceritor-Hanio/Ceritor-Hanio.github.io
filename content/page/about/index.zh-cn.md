---
title: About
description: 哈尔滨工业大学人工智能专业本科生个人学术主页
layout: about
menu:
    main:
        weight: 1
        params:
            icon: home
comments: false
profile:
    name: Ceritor Hanio
    role: 哈尔滨工业大学 · 人工智能专业 · 本科生
    period: 2024.09 – 至今
    bio: 就读于哈尔滨工业大学人工智能专业。平时的探索与实践主要围绕多模态视觉与生成图像鉴伪、具身智能与多无人机协同、强化学习及大模型后训练展开，同时也关注能够切实服务研究与开发的 AI 工程工具。
    interest_label: 学术兴趣
    interest_statement: 对一切能够提升人类生产力的人工智能都抱有浓烈兴趣。
    topics:
        - 多模态视觉与生成图像鉴伪
        - 具身智能与多机协同
        - 强化学习与大模型后训练
        - AI 工程与效率工具
    links:
        projects: 项目库
        blog: 技术博客
        archives: 文章归档
        github_url: https://github.com/Ceritor-Hanio
        github_label: GitHub
news:
    title: News · 动态
    items:
        - date: "2026.12"
          tag: 实验
          text: 完成基于 Qwen3-0.6B 的 Wordle 多轮工具调用后训练实验（LoRA SFT 与 GRPO），并在 120 词留出测试集上完成四组模型对照评测。
          project: qwen-wordle-posttrain
        - date: "2026.11–12"
          tag: 研究
          text: 推进「生成图像鉴伪 · 同图不同理由对照」探索研究，在冻结参数 FakeVLM 上完成多组理由对照、图文错配交换与层间激活修补实验。
          project: generated-image-forensics-rationales
        - date: "2026.10"
          tag: 获奖
          text: 「CADC 多无人机协同探索与建图」获得 2026 年 CADC · 科技创新评比 · 三等奖。
          project: cadc-multi-uav-exploration
        - date: "2026.06"
          tag: 获奖
          text: 「课瞳 · 课堂异常行为检测」获得 2026 年中国大学生计算机设计大赛 · 全国三等奖（团队）。
          project: ketong-classroom-anomaly-detection
        - date: "2026"
          tag: 获奖
          text: 「数字冰壶策略学习与对战系统」获得 2026 年全国大学生冰壶人工智能挑战赛 · 数字冰壶项目 · 全国三等奖。
          project: digital-curling-rl
        - date: "2026"
          tag: 获奖
          text: 「昇腾 CANN 算子实训」获得 昇腾 CANN 算子实训 · 校内赛 · 第一名。
          project: ascend-cann-operators
        - date: "2026.02"
          tag: 竞赛
          text: 参加北回归线黑客松，完成「SO101 桌上高尔夫 · 球杆抓取与击球」双相机演示采集、ACT 策略训练与真机部署。
          project: so101-tabletop-golf
        - date: "2025.10"
          tag: 获奖
          text: 「CADC 模拟搜救 · 视觉与机械臂控制」获得 2025 年 CADC · 模拟搜救赛项 · 一等奖（团队）。
          project: cadc-simulated-rescue
education:
    title: 教育经历
    items:
        - period: "2024.09 – 至今"
          institution: 哈尔滨工业大学
          detail: 人工智能专业 · 本科
        - period: "2021.09 – 2024.06"
          institution: 汕头市潮阳实验学校
          detail: 理科方向
          award: 信息竞赛 · 二等奖
selected_projects:
    title: 代表研究与项目
    all_label: 查看全部项目
    detail_label: 详情
    slugs:
        - generated-image-forensics-rationales
        - qwen-wordle-posttrain
        - cadc-multi-uav-exploration
        - digital-curling-rl
        - so101-tabletop-golf
        - ketong-classroom-anomaly-detection
tech_stack:
    title: 技术栈
    groups:
        - name: 编程语言
          items: [Python, C, C++, Go, TypeScript, JavaScript, Java]
        - name: AI 与机器学习
          items: [PyTorch, YOLOv8, OpenCV, LeRobot, ACT, PPO, BC, LoRA / GRPO, 昇腾 CANN]
        - name: 机器人与仿真
          items: [ROS / ROS 2, Gazebo, PX4 / MAVROS, RACER, EGO-Planner, SO101, Arduino]
        - name: 系统与工程
          items: [Linux, Docker, Git, React, Next.js, Vue, FastAPI, WebSocket, MySQL, Redis, MinIO]
recent_posts:
    title: 近期笔记
    all_label: 浏览全部博客
    archives_label: 归档
    empty_text: 暂无文章。
---