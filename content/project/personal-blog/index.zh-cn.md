---
title: 个人博客
slug: personal-blog
summary: 基于 Hugo 与 Stack 主题深度定制的中英双语静态博客，部署于 GitHub Pages，集成项目库、归档视图、折叠侧边栏与代码高亮。
project_group: personal
project_group_label: 个人项目
period: "2025–2026"
role: 独立设计与开发维护
status: 持续维护中
stack: [Hugo, Go, SCSS, JavaScript, GitHub Pages]
tags: [个人站点]
repository: https://github.com/Ceritor-Hanio/Ceritor-Hanio.github.io
repository_label: 查看源码
comments: false
---

## 项目背景与目标

搭建并长期维护个人技术博客与项目展示站点，用于沉淀学习笔记、比赛总结、研究记录和工程项目文档，同时提供中英双语阅读体验。

## 功能与定制实现

站点基于 Hugo 与 Stack 主题构建，并在布局模板、样式表与前端交互上进行了系统定制。

- **双语内容体系**：支持中文（默认）与英文双语切换，定制语言切换组件并补全中文模式下的深色模式提示文本。
- **页面与布局定制**：重构归档（Archives）、关于（About）、博客列表（Blog）和文章详情页排版，调整正文宽度、标题层级、行距、右侧栏折叠展开逻辑与紧凑型代码块配色及语法高亮。
- **项目展示与详情页**：新增项目总览页，按竞赛、研究、开源项目、个人项目与外包分类展示，支持个人项目标签筛选、统一获奖样式短代码，并为每个项目配备独立的双语详情页、目录导航与上下篇切换。

## 当前成果与维护方式

- 站点通过 GitHub Pages 自动发布，持续同步新的技术文章与项目进展。
- 所有自定义模板、SCSS 模块与前端脚本均收敛在仓库 `layouts/`、`assets/` 与 `content/` 目录中，便于版本管理与增量迭代。
