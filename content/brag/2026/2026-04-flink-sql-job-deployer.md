---
date: '2026-04-01'
title: 'Built a CI deployer that turns Flink SQL in the monorepo into Kubernetes jobs'
impact: 'TODO: quantify (e.g. N Flink SQL jobs deployable per environment from a merge)'
theme: 'Delivery & Automation'
company: 'METRO Markets'
skills: ['Flink', 'Kubernetes', 'Kustomize', 'Vault', 'Python']
highlight: true
draft: true
---

Built a deployer pipeline (January–April) that picks Flink SQL jobs out of the monorepo, renders them from templates and deploys them as session jobs on Kubernetes. Added per-environment Kustomize overlays (including prod), multi-job deploys, parallelism overrides, Vault-managed secrets and a Flink staging dashboard. This replaced hand-run deployments with a repeatable path from merge to running job. TODO: confirm how many jobs use it.
