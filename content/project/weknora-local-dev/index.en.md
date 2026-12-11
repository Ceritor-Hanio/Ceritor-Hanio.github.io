---
title: WeKnora Local Development Environment
slug: weknora-local-dev
summary: Local development setup for WeKnora using Docker Compose overrides and a PowerShell launch script for the Go backend and web frontend.
catalog_id: P009
project_group: open-source
project_group_label: Open-Source Projects
period: "2026"
role: Local dev environment setup and scripting
status: Running locally
stack: [WeKnora, Go, Docker Compose, PowerShell]
comments: false
---

## Background and Scope

To support local debugging and code exploration of WeKnora on Windows, this setup provides a repeatable way to start backing services alongside the Go backend and web frontend.

## Setup and Implementation

Local configuration lives under `.local-dev/` without altering upstream application logic.

- Added a Docker Compose override binding service ports to loopback interfaces while preserving the local `.env` configuration.
- Created `.local-dev/dev.ps1` to launch backing containers, the Go backend, and the web frontend in a consistent workflow.

## My Contributions

- Documented local runtime dependencies, port bindings, and environment variables for WeKnora.
- Authored and verified the Docker Compose override and `.local-dev/dev.ps1` launch script.

## Results and Scope Boundaries

- Enables repeatable local startup and debugging of WeKnora's backend and frontend services.
- Scope is limited to local development tooling, with no upstream Wiki/RAG feature implementations or merged PRs claimed.
