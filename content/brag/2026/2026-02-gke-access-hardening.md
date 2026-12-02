---
date: '2026-02-01'
title: 'Hardened access to the data platform GKE clusters'
impact: 'SSH blocked on node pools across 5 Kafka and BI GKE clusters (Jan–May); Workload Identity bindings managed in Terraform'
theme: 'Reliability & Incidents'
company: 'METRO Markets'
skills: ['GKE', 'Terraform', 'Workload Identity', 'GCP']
highlight: false
draft: false
---

Rolled out SSH blocking on GKE node pools across the Kafka dev, staging and prod clusters and the BI staging and prod clusters, and switched dev to DNS-based GKE control-plane endpoints. In parallel, added Workload Identity bindings in Terraform so services authenticate without long-lived keys.
