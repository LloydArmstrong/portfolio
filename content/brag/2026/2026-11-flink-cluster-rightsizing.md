---
date: '2026-11-01'
title: 'Rightsized the Flink clusters and gave them dedicated GKE capacity'
impact: 'Dev TaskManagers cut from 15 to 3 (-80%, ~12 vCPU / 72 GiB freed); TODO: staging and prod'
theme: 'Cost & Efficiency'
company: 'METRO Markets'
skills: ['Flink', 'GKE', 'Terraform', 'Kubernetes']
highlight: false
draft: true
---

Created a dedicated GKE node pool for Flink, stood up a new Flink cluster with Prometheus metrics, and rightsized task manager and operator resources across dev, staging and prod. Enabled high availability on the dev cluster. As jobs moved to the new autoscaled platform, scaled the legacy dev cluster down from 15 to 3 TaskManagers. TODO: add staging and prod numbers.
