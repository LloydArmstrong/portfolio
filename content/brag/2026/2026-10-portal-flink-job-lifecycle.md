---
date: '2026-10-01'
title: 'Gave teams self-service control of their Flink jobs in the data platform portal'
impact: 'Suspend, savepoint, stateful upgrades and advanced settings shipped across 14 merged PRs'
theme: 'Delivery & Automation'
company: 'METRO Markets'
skills: ['Flink', 'Kubernetes', 'Python', 'TypeScript']
highlight: true
draft: false
---

Extended the data platform portal so engineers can run the full lifecycle of their Flink jobs themselves rather than going through the platform team. Added job suspension, on-demand savepoints, `last-state` upgrades that keep job state across redeploys, an advanced-settings panel and a Flink dashboard, and reworked the job management flow. Moved cluster-level Flink configuration out of the portal and into the operator so the defaults live in one place.
