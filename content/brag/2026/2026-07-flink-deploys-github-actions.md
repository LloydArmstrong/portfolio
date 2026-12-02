---
date: '2026-07-01'
title: 'Moved Flink job deployments to GitHub Actions'
impact: 'Flink job deploys run from GitHub Actions, independent of the earlier pipeline stages'
theme: 'Delivery & Automation'
company: 'METRO Markets'
skills: ['GitHub Actions', 'Flink', 'Kubernetes']
highlight: false
draft: false
---

Added a GitHub Action for Flink job deploys, decoupled cluster deploys from earlier pipeline stages, and brought the operator-based Flink deployment under the Kafka infrastructure repo. Also removed deprecated IAM roles and service accounts.
