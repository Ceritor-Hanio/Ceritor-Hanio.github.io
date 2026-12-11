---
title: WeKnora 本地开发环境
slug: weknora-local-dev
summary: 整理面向 WeKnora 的本地开发启动方案，包含 Docker Compose 覆盖配置与 Go 后端、Web 前端 PowerShell 启动脚本。
catalog_id: P009
project_group: open-source
project_group_label: 开源项目
period: "2026"
role: 本地开发环境搭建与脚本维护
status: 本地可运行
stack: [WeKnora, Go, Docker Compose, PowerShell]
comments: false
---

## 项目背景与目标

为方便在 Windows 本地环境中调试开源项目 WeKnora，需要一套可重复启动、端口隔离且保留本地配置的环境脚本，降低前后端联调门槛。

## 环境配置与实现

本地开发环境集中在 `.local-dev/` 目录下维护，与上游仓库代码解耦。

- 编写 Docker Compose 覆盖配置，将依赖服务端口限定在本地回环地址（loopback），并保留现有 `.env` 配置。
- 编写 `.local-dev/dev.ps1` PowerShell 启动脚本，统一拉起基础设施容器、Go 后端服务与 Web 前端开发服务。

## 个人工作内容

- 梳理 WeKnora 本地运行的依赖服务、端口约定与环境变量要求。
- 编写并验证 Docker Compose 覆盖文件及 `.local-dev/dev.ps1` 一键启动脚本，打通本地前后端联调流程。

## 当前成果与边界

- 已在本地跑通基础设施容器与 Go 后端、Web 前端开发环境，支持日常代码阅读与调试。
- 当前工作限定在本地开发环境与启动脚本搭建，不涉及对上游 Wiki 或 RAG 核心功能的新增宣称，亦未主张已合入上游 PR。
