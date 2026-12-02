---
date: '2026-06-01'
title: 'Upgraded Airbyte to Helm chart v2 on Argo CD with an external database'
impact: 'Airbyte deployed declaratively through Argo CD, with its state in managed Cloud SQL instead of the cluster'
theme: 'Platform & Architecture'
company: 'METRO Markets'
skills: ['Airbyte', 'Helm', 'Argo CD', 'Terraform', 'SOPS']
highlight: false
draft: false
---

Over April–June, moved Airbyte to Helm chart v2, deployed it through Argo CD with SOPS-managed secrets, and moved its state to an external Cloud SQL database with a dedicated storage bucket. Also removed the unused ClickHouse resources from Terraform state.
