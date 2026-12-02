---
date: '2026-06-01'
title: 'Upgraded Airbyte to Helm chart v2 on Argo CD with an external database'
impact: 'TODO: quantify (e.g. N connections migrated, no sync downtime)'
theme: 'Platform & Architecture'
company: 'METRO Markets'
skills: ['Airbyte', 'Helm', 'Argo CD', 'Terraform', 'SOPS']
highlight: false
draft: true
---

Over April–June, moved Airbyte to Helm chart v2, deployed it through Argo CD with SOPS-managed secrets, and moved its state to an external Cloud SQL database with a dedicated storage bucket. Also removed the unused ClickHouse resources from Terraform state. TODO: confirm outcome.
