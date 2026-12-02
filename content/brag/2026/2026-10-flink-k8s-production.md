---
date: '2026-10-01'
title: 'Took the operator-based Flink platform to production'
impact: 'Operator-based Flink running in production on a dedicated node pool, with fewer JobManager replicas in staging and prod'
theme: 'Platform & Architecture'
company: 'METRO Markets'
skills: ['Flink', 'GKE', 'Terraform', 'Kustomize']
highlight: false
draft: false
---

Brought the new Flink Kubernetes Operator setup into production: created a dedicated production node pool in Terraform, tuned memory for prod workloads, fixed the production deploy path and cut redundant JobManager replicas in staging and prod. Simplified the environments by folding separate sandbox and integration setups into dev, with RBAC and secret handling to match.
