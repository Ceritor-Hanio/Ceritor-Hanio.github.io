---
title: 课瞳 · 课堂异常行为检测
slug: ketong-classroom-anomaly-detection
summary: 面向课堂场景的异常行为识别模型训练与 FastAPI 推理服务，实现图片拉取、座位匹配与异常事件异步上报。
catalog_id: P004
project_group: competitions
project_group_label: 竞赛
period: "2026.06"
role: YOLOv8 模型训练与 AI 推理服务开发
status: 竞赛交付完成
recognition: 2026 年中国大学生计算机设计大赛 · 全国三等奖（团队）
stack: [Python, FastAPI, YOLOv8, MinIO, Docker]
comments: false
---

## 项目背景与目标

项目参加 2026 年中国大学生计算机设计大赛，针对课堂图像中的低头玩手机、趴睡等异常行为，提供可接入业务平台的视觉检测能力与异步上报服务。

## 系统架构与实现

AI 服务采用 FastAPI 构建，对外暴露 `POST /api/v1/anomaly/detect` 推理入口及健康检查、就绪探针接口，内部由 `Orchestrator` 串联完整处理链路。

- `BackendClient` 获取当前教室的座位标注信息，`MinIOClient` 从对象存储拉取待检测图像。
- 推理阶段通过 `ProcessPoolExecutor` 调用 Ultralytics YOLOv8 模型执行目标检测，避免阻塞主事件循环。
- `Matcher` 过滤 `sleep` 与 `Using_phone` 两类目标，并按座位区域包含关系执行一对一匹配。
- `Reporter` 负责异步批量 HTTP 上报异常结果，内置失败重试机制；服务配套 Docker、Docker Compose 与 systemd 部署配置。

## 个人工作内容

- 编写 `train_yolov8s.py` 完成 YOLOv8s 检测模型的训练与权重导出。
- 设计并实现完整的 FastAPI AI 推理服务，覆盖对象存储读取、多进程推理调度、座位匹配逻辑与异步批量上报。
- 补齐健康检查、就绪检测接口及容器化与系统服务部署脚本。

## 当前成果与边界

- 团队作品获 2026 年中国大学生计算机设计大赛全国三等奖。
- 个人职责聚焦在模型训练脚本与独立 AI 推理服务，业务后端与前端展示由团队其他成员负责。
- 服务直接从 MinIO 拉取图像，默认关闭 Redis 缓存（`redis_enabled=False`）；当前公开记录以服务链路与部署验证为主，未附带统一基准下的 mAP 或吞吐压测指标。
