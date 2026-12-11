---
title: AIGC 图像异常检测面试手册
slug: aigc-anomaly-interview-guide
summary: 基于 `build_content.py` 构建至 `dist/` 的离线静态复习站点，支持 AIGC 图像异常检测高频问答检索、模拟面试与本地笔记。
catalog_id: P018
project_group: personal
project_group_label: 个人项目
period: "2026"
role: 静态站点构建与题库整理
status: 本地可用
stack: [静态网站, Python, 计算机视觉]
tags: [学习工具]
comments: false
---

## 项目背景与目标

针对 AIGC 生成图像检测与异常识别方向的技术面试准备需求，构建一个可离线打开的静态复习手册，把高频概念、追问思路与个人笔记汇总在同一页面内。

## 构建流程与功能

- 通过 `build_content.py` 将结构化内容编译生成到 `dist/` 目录，无需后端服务即可离线访问。
- 提供关键词检索问答库、模拟面试练习模式以及本地持久化学习笔记功能。

## 当前成果与边界

- 已完成离线静态站点的构建与日常复习接入。
- 站内用于说明评测概念的 40 组指标数值为教学用合成示例，不代表实测实验结果，亦不替代研究项目 P007 的受控实验记录。
