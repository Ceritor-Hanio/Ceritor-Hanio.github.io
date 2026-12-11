---
title: SO101 桌上高尔夫 · 球杆抓取与击球
slug: so101-tabletop-golf
summary: 北回归线黑客松参赛项目，基于双相机采集 100 条演示数据，在 LeRobot 上训练 ACT 策略并部署至 SO101 实体机械臂。
catalog_id: P003
project_group: competitions
project_group_label: 竞赛
period: "2026.02"
role: 数据采集、ACT 策略训练与真机部署
status: 黑客松完成
stack: [SO101, LeRobot, ACT, 双相机]
repository: https://github.com/bluchencierey-blip/CS-fishing-Lerobot
repository_label: 查看仓库
comments: false
---

## 项目背景与目标

项目为北回归线黑客松参赛作品，目标是在限定时间内让低成本桌面级 SO101 机械臂完成球杆抓取与推杆击球任务，将高尔夫球送入桌面球洞。

## 系统架构与实现

整套流程基于 LeRobot 模仿学习框架与双目视角相机搭建。

- 使用双相机同步录制桌面场景与机械臂状态，共采集 100 条完整击球演示轨迹。
- 在 LeRobot 框架中训练 ACT（Action Chunking with Transformers）策略模型，学习从双视角图像和关节状态到动作序列的映射。
- 将训练后的权重部署到 SO101 真机执行闭环推理，以高尔夫球最终是否入洞作为单次试跑的判据。

## 个人工作内容

- 搭建双相机采集环境，参与并完成 100 条击球演示数据的录制与整理。
- 基于 LeRobot 完成 ACT 策略的训练配置、模型训练与真机推理部署调试。
- 在黑客松现场完成连续试跑验证与参数微调。

## 当前成果与边界

- 在黑客松周期内跑通“双相机采集—ACT 训练—SO101 真机击球”完整闭环，并留下团队代码仓库。
- 试跑以球是否入洞作为现场判据，未留存完整的正式统计报表，因此不将口头记忆比例作为实测成功率指标。
- 仓库中包含的 SmolVLA 相关配置属于团队探索内容，并非个人微调成果；本项目与后续 LeRobot 源码架构分析（P008）分属独立工作。
