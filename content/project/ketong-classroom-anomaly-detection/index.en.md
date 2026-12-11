---
title: Ketong · Classroom Behavior Detection
slug: ketong-classroom-anomaly-detection
summary: YOLOv8 model training and a FastAPI inference service for classroom anomaly detection, seat matching, and asynchronous event reporting.
catalog_id: P004
project_group: competitions
project_group_label: Competitions
period: "2026.06"
role: YOLOv8 model training and AI inference service development
status: Competition submission completed
recognition: 2026 Chinese Collegiate Computing Competition · National Third Prize (Team)
stack: [Python, FastAPI, YOLOv8, MinIO, Docker]
comments: false
---

## Background and Scope

Developed for the 2026 Chinese Collegiate Computing Competition, this project provides vision-based detection of classroom behaviors such as sleeping and phone usage, integrated with a broader teaching management system.

## Architecture and Implementation

The AI service is built with FastAPI, exposing `POST /api/v1/anomaly/detect` along with liveness and readiness endpoints, coordinated internally by an `Orchestrator`.

- `BackendClient` fetches classroom seat annotations, and `MinIOClient` retrieves target frames from object storage.
- Ultralytics YOLOv8 inference runs inside a `ProcessPoolExecutor` to keep the API event loop responsive.
- `Matcher` filters `sleep` and `Using_phone` detections and performs one-to-one containment matching against annotated seat regions.
- `Reporter` sends matched anomaly records in asynchronous HTTP batches with retry logic, packaged with Docker, Docker Compose, and systemd configurations.

## My Contributions

- Implemented `train_yolov8s.py` for YOLOv8s training and checkpoint export.
- Designed and built the FastAPI AI inference service covering MinIO image retrieval, multi-process inference, seat matching, and asynchronous reporting.
- Added health and readiness probes together with container and systemd deployment files.

## Results and Scope Boundaries

- The team entry won National Third Prize in the 2026 Chinese Collegiate Computing Competition.
- My scope covered model training and the standalone AI service, while the business backend and frontend were built by teammates.
- Images are fetched directly from MinIO with Redis buffering disabled (`redis_enabled=False`); this write-up focuses on verified service design and omits unverified mAP or throughput claims.
