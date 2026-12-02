---
date: '2026-11-01'
title: 'Built tooling to migrate legacy Flink jobs and retire the old deploy pipeline'
impact: 'TODO: quantify (e.g. N legacy jobs migrated / audited)'
theme: 'Delivery & Automation'
company: 'METRO Markets'
skills: ['Python', 'Flink', 'GitHub Actions']
highlight: false
draft: true
---

Wrote a tested migrator tool (with SQL auditing) that converts legacy Flink job definitions to the new Kubernetes-based setup, and marked the old GitLab-based Flink deployment pipeline as deprecated. Moved the Kafka/Flink infrastructure repo off GitLab CI to GitHub, continuing the [GitLab → GitHub migration](/brag/). Added a Flink error summary to the portal's deployments view so failing jobs are easier to diagnose. TODO: confirm how many jobs have moved and when the old pipeline is switched off.
